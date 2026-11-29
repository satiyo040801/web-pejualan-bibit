<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductVariety;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use InvalidArgumentException;

class OrderService
{
    public static function createOrder(array $customerData, array $itemsData): Order
    {
        if (empty($itemsData)) {
            throw new InvalidArgumentException("Keranjang belanja tidak boleh kosong.");
        }

        return DB::transaction(function () use ($customerData, $itemsData) {
            $subtotal = 0;
            $itemsToCreate = [];

            foreach ($itemsData as $item) {
                $product = Product::findOrFail($item['product_id']);

                if (!$product->is_active) {
                    throw new InvalidArgumentException("Produk {$product->name} saat ini tidak aktif / tidak tersedia.");
                }

                $quantity = max(1, intval($item['quantity'] ?? 1));

                // Real-time stock validation
                if ($product->stock < $quantity) {
                    throw new InvalidArgumentException(
                        "Maaf, stok bibit '{$product->name}' tidak mencukupi. Tersedia: {$product->stock} bibit, diminta: {$quantity} bibit."
                    );
                }

                // Zero-trust pricing: use base price from DB
                $unitPrice = $product->base_price > 0 ? $product->base_price : $product->price_min;
                $varietyName = null;
                $varietyModel = null;

                if (!empty($item['variety_id'])) {
                    $variety = ProductVariety::where('product_id', $product->id)->find($item['variety_id']);
                    if ($variety) {
                        $varietyModel = $variety;
                        $varietyName = $variety->name;
                        $unitPrice += $variety->additional_price;

                        if ($variety->stock > 0 && $variety->stock < $quantity) {
                            throw new InvalidArgumentException(
                                "Maaf, stok varietas '{$variety->name}' untuk {$product->name} tersisa {$variety->stock} bibit."
                            );
                        }
                    }
                } elseif (!empty($item['variety_name'])) {
                    $varietyName = $item['variety_name'];
                }

                $itemSubtotal = $unitPrice * $quantity;
                $subtotal += $itemSubtotal;

                $itemsToCreate[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'variety_name' => $varietyName,
                    'plant_size' => $item['plant_size'] ?? $product->plant_size,
                    'price' => $unitPrice,
                    'quantity' => $quantity,
                    'subtotal' => $itemSubtotal,
                    'product_model' => $product,
                    'variety_model' => $varietyModel,
                ];
            }

            // Generate unique human-readable order number, e.g. RB-202611-0001
            $datePrefix = date('Ym');
            $countToday = Order::where('order_number', 'LIKE', "RB-{$datePrefix}-%")->count() + 1;
            $orderNumber = sprintf("RB-%s-%04d", $datePrefix, $countToday);

            // Ensure absolute uniqueness
            while (Order::where('order_number', $orderNumber)->exists()) {
                $orderNumber = sprintf("RB-%s-%04d", $datePrefix, ++$countToday);
            }

            $shippingCost = 0; // To be agreed on WhatsApp or set by admin
            $totalAmount = $subtotal + $shippingCost;

            $order = Order::create([
                'order_number' => $orderNumber,
                'customer_name' => trim($customerData['customer_name']),
                'customer_phone' => trim($customerData['customer_phone']),
                'delivery_method' => $customerData['delivery_method'] ?? 'pickup',
                'delivery_address' => $customerData['delivery_address'] ?? null,
                'notes' => $customerData['notes'] ?? null,
                'subtotal' => $subtotal,
                'shipping_cost' => $shippingCost,
                'total_amount' => $totalAmount,
                'status' => 'pending',
            ]);

            foreach ($itemsToCreate as $itemData) {
                // Decrement stock in physical inventory
                $prod = $itemData['product_model'];
                if ($prod && $prod->stock >= $itemData['quantity']) {
                    $prod->decrement('stock', $itemData['quantity']);
                }
                if (!empty($itemData['variety_model']) && $itemData['variety_model']->stock >= $itemData['quantity']) {
                    $itemData['variety_model']->decrement('stock', $itemData['quantity']);
                }

                unset($itemData['product_model']);
                unset($itemData['variety_model']);

                $itemData['order_id'] = $order->id;
                OrderItem::create($itemData);
            }

            // Load items relationship for subsequent message generation
            $order->load('items');

            return $order;
        });
    }

    /**
     * Membatalkan pesanan dan mengembalikan stok fisik bibit ke database MySQL (Auto-Restore).
     */
    public static function cancelOrder(Order $order, string $reason = 'Dibatalkan'): bool
    {
        if ($order->status === 'cancelled') {
            return false; // Sudah pernah dibatalkan, cegah restore stok ganda
        }

        return DB::transaction(function () use ($order, $reason) {
            $order->loadMissing('items');

            // Kembalikan stok fisik untuk setiap item bibit
            foreach ($order->items as $item) {
                if ($item->product_id) {
                    $product = Product::find($item->product_id);
                    if ($product) {
                        $product->increment('stock', $item->quantity);
                    }
                }

                if (!empty($item->variety_name) && $item->product_id) {
                    $variety = ProductVariety::where('product_id', $item->product_id)
                        ->where('name', $item->variety_name)
                        ->first();
                    if ($variety) {
                        $variety->increment('stock', $item->quantity);
                    }
                }
            }

            $currentNotes = $order->notes ? $order->notes . " | " : "";
            $order->notes = $currentNotes . "[Batal: {$reason} pada " . now()->format('Y-m-d H:i') . "]";
            $order->status = 'cancelled';
            $order->save();

            return true;
        });
    }

    /**
     * Membersihkan pesanan berstatus pending yang melewati batas waktu standar e-commerce (24 jam)
     * dan otomatis mengembalikan stok bibit yang terkunci.
     */
    public static function cleanupExpiredPendingOrders(int $hours = 24): int
    {
        $expiredCutoff = now()->subHours($hours);

        // Cari pesanan pending yang belum dibayar / belum diverifikasi dan sudah lewat 24 jam
        $expiredOrders = Order::where('status', 'pending')
            ->where('created_at', '<', $expiredCutoff)
            ->get();

        $count = 0;
        foreach ($expiredOrders as $order) {
            $cancelled = self::cancelOrder(
                $order,
                "Kedaluwarsa otomatis (melewati batas waktu standar {$hours} jam tanpa konfirmasi WhatsApp)"
            );
            if ($cancelled) {
                $count++;
            }
        }

        return $count;
    }
}
