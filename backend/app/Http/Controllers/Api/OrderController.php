<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\OrderService;
use App\Services\WhatsAppService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name' => ['required', 'string', 'max:150'],
            'customer_phone' => ['required', 'string', 'max:25'],
            'delivery_method' => ['required', 'in:pickup,delivery'],
            'delivery_address' => ['nullable', 'string', 'max:500'],
            'notes' => ['nullable', 'string', 'max:500'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'exists:products,id'],
            'items.*.variety_id' => ['nullable', 'integer'],
            'items.*.variety_name' => ['nullable', 'string'],
            'items.*.plant_size' => ['nullable', 'string'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
        ]);

        try {
            $order = OrderService::createOrder(
                [
                    'customer_name' => $validated['customer_name'],
                    'customer_phone' => $validated['customer_phone'],
                    'delivery_method' => $validated['delivery_method'],
                    'delivery_address' => $validated['delivery_address'] ?? null,
                    'notes' => $validated['notes'] ?? null,
                ],
                $validated['items']
            );

            $waUrl = WhatsAppService::generateOrderUrl($order);
            $waMessage = WhatsAppService::formatOrderMessage($order);

            return response()->json([
                'success' => true,
                'message' => 'Pesanan berhasil dicatat.',
                'order' => $order,
                'whatsapp_url' => $waUrl,
                'whatsapp_message' => $waMessage,
            ], 201);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * Real-time stock validation endpoint before customer checks out.
     */
    public function validateStock(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'exists:products,id'],
            'items.*.variety_id' => ['nullable', 'integer'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
        ]);

        $results = [];
        $allAvailable = true;

        foreach ($validated['items'] as $item) {
            $product = \App\Models\Product::find($item['product_id']);
            $requestedQty = intval($item['quantity']);

            if (!$product || !$product->is_active) {
                $allAvailable = false;
                $results[] = [
                    'product_id' => $item['product_id'],
                    'product_name' => $product ? $product->name : 'Produk Tidak Ditemukan',
                    'requested_quantity' => $requestedQty,
                    'available_stock' => 0,
                    'is_available' => false,
                    'message' => 'Produk sedang tidak aktif atau tidak tersedia.',
                ];
                continue;
            }

            $variety = null;
            if (!empty($item['variety_id'])) {
                $variety = \App\Models\ProductVariety::where('product_id', $product->id)->find($item['variety_id']);
            }

            $productStock = intval($product->stock);
            $isProductStockSufficient = $productStock >= $requestedQty;

            $isVarietyStockSufficient = true;
            $varietyStock = null;
            if ($variety && $variety->stock > 0) {
                $varietyStock = intval($variety->stock);
                if ($varietyStock < $requestedQty) {
                    $isVarietyStockSufficient = false;
                }
            }

            $isAvailable = $isProductStockSufficient && $isVarietyStockSufficient;
            if (!$isAvailable) {
                $allAvailable = false;
            }

            $message = 'Stok tersedia.';
            if (!$isProductStockSufficient) {
                $message = "Stok {$product->name} tersisa {$productStock} bibit (diminta {$requestedQty}).";
            } elseif (!$isVarietyStockSufficient) {
                $message = "Stok varietas {$variety->name} tersisa {$varietyStock} bibit (diminta {$requestedQty}).";
            }

            $results[] = [
                'product_id' => $product->id,
                'product_name' => $product->name,
                'variety_id' => $variety ? $variety->id : null,
                'variety_name' => $variety ? $variety->name : null,
                'requested_quantity' => $requestedQty,
                'available_stock' => $productStock,
                'is_available' => $isAvailable,
                'message' => $message,
            ];
        }

        return response()->json([
            'success' => true,
            'all_available' => $allAvailable,
            'items' => $results,
        ]);
    }

    public function showByOrderNumber(string $orderNumber): JsonResponse
    {
        $order = Order::with(['items', 'payment.bankAccount'])
            ->where('order_number', $orderNumber)
            ->firstOrFail();

        // Cek kedaluwarsa otomatis standar e-commerce (24 jam)
        if ($order->status === 'pending' && $order->created_at < now()->subHours(24)) {
            \App\Services\OrderService::cancelOrder(
                $order,
                "Kedaluwarsa otomatis (melewati batas waktu standar 24 jam tanpa konfirmasi WhatsApp)"
            );
            $order->refresh();
        }

        $waUrl = \App\Services\WhatsAppService::generateOrderUrl($order);
        $waMessage = \App\Services\WhatsAppService::formatOrderMessage($order);

        return response()->json([
            'success' => true,
            'data' => $order,
            'whatsapp_url' => $waUrl,
            'whatsapp_message' => $waMessage,
        ]);
    }

    public function markWaRedirected($id): JsonResponse
    {
        $order = Order::findOrFail((int) $id);
        $order->update([
            'wa_redirected_at' => now(),
            'status' => $order->status === 'pending' ? 'waiting_payment' : $order->status,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Status pengalihan WhatsApp diperbarui.',
            'data' => $order,
        ]);
    }

    // === ADMIN ENDPOINTS ===

    public function adminIndex(Request $request): JsonResponse
    {
        // Jalankan pembersihan pesanan kedaluwarsa secara otomatis di latar belakang
        \App\Services\OrderService::cleanupExpiredPendingOrders(24);

        $query = Order::with(['items', 'payment']);

        if ($status = $request->query('status')) {
            if ($status === 'abandoned') {
                // Pesanan yang berhenti sebelum membuka WhatsApp
                $query->where('status', 'pending')->whereNull('wa_redirected_at');
            } elseif ($status !== 'semua') {
                $query->where('status', $status);
            }
        }

        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('order_number', 'like', "%{$search}%")
                  ->orWhere('customer_name', 'like', "%{$search}%")
                  ->orWhere('customer_phone', 'like', "%{$search}%");
            });
        }

        $perPage = intval($request->query('per_page', 20));
        $orders = $query->latest()->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $orders->items(),
            'meta' => [
                'current_page' => $orders->currentPage(),
                'last_page' => $orders->lastPage(),
                'total' => $orders->total(),
            ],
        ]);
    }

    public function adminShow($id): JsonResponse
    {
        $order = Order::with(['items', 'payment.bankAccount', 'payment.verifier'])
            ->findOrFail((int) $id);

        return response()->json([
            'success' => true,
            'data' => $order,
        ]);
    }

    public function adminUpdateStatus(Request $request, $id): JsonResponse
    {
        $order = Order::findOrFail((int) $id);

        $validated = $request->validate([
            'status' => [
                'required',
                'in:pending,waiting_payment,waiting_verification,paid,processing,shipped,completed,cancelled'
            ],
            'shipping_cost' => ['nullable', 'numeric', 'min:0'],
            'reason' => ['nullable', 'string', 'max:255'],
        ]);

        if (isset($validated['shipping_cost'])) {
            $shippingCost = floatval($validated['shipping_cost']);
            $order->shipping_cost = $shippingCost;
            $order->total_amount = $order->subtotal + $shippingCost;
        }

        if ($validated['status'] === 'cancelled' && $order->status !== 'cancelled') {
            // Batalkan dan kembalikan stok fisik ke kebun
            \App\Services\OrderService::cancelOrder(
                $order,
                $validated['reason'] ?? 'Dibatalkan oleh Admin'
            );
        } else {
            $order->status = $validated['status'];
            $order->save();
        }

        return response()->json([
            'success' => true,
            'message' => "Status pesanan {$order->order_number} berhasil diperbarui menjadi {$order->status}.",
            'data' => $order->fresh(['items', 'payment']),
        ]);
    }

    public function adminDestroy($id): JsonResponse
    {
        $order = Order::with('items')->findOrFail((int) $id);

        // Jika pesanan belum dibatalkan atau selesai, kembalikan stok fisik ke kebun
        if ($order->status !== 'cancelled' && $order->status !== 'completed') {
            \App\Services\OrderService::cancelOrder(
                $order,
                'Stok dikembalikan otomatis karena data pesanan dihapus oleh Admin'
            );
        }

        $orderNumber = $order->order_number;
        $order->delete(); // cascade on delete handles items & payment

        return response()->json([
            'success' => true,
            'message' => "Pesanan #{$orderNumber} berhasil dihapus permanen.",
        ]);
    }

    public function adminBatchDestroy(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['required', 'integer', 'exists:orders,id'],
        ]);

        $count = 0;
        foreach ($validated['ids'] as $id) {
            $order = Order::with('items')->find($id);
            if ($order) {
                if ($order->status !== 'cancelled' && $order->status !== 'completed') {
                    \App\Services\OrderService::cancelOrder(
                        $order,
                        'Stok dikembalikan otomatis karena data pesanan dihapus massal oleh Admin'
                    );
                }
                $order->delete();
                $count++;
            }
        }

        return response()->json([
            'success' => true,
            'message' => "{$count} data pesanan berhasil dihapus.",
            'deleted_count' => $count,
        ]);
    }
}
