<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    public function sales(Request $request): JsonResponse
    {
        $query = Order::with('items');

        if ($startDate = $request->query('start_date')) {
            $query->whereDate('created_at', '>=', $startDate);
        }
        if ($endDate = $request->query('end_date')) {
            $query->whereDate('created_at', '<=', $endDate);
        }
        if ($status = $request->query('status')) {
            if ($status !== 'semua') {
                $query->where('status', $status);
            }
        }

        $orders = $query->latest()->get();

        $totalTransactions = $orders->count();
        $totalIncome = $orders->whereIn('status', ['paid', 'completed', 'shipped', 'processing'])->sum('total_amount');
        $successfulOrders = $orders->whereIn('status', ['paid', 'completed'])->count();

        return response()->json([
            'success' => true,
            'data' => [
                'summary' => [
                    'total_transactions' => $totalTransactions,
                    'total_income' => $totalIncome,
                    'successful_orders' => $successfulOrders,
                ],
                'orders' => $orders,
            ],
        ]);
    }

    public function exportCsv(Request $request): StreamedResponse
    {
        $query = Order::with('items');

        if ($startDate = $request->query('start_date')) {
            $query->whereDate('created_at', '>=', $startDate);
        }
        if ($endDate = $request->query('end_date')) {
            $query->whereDate('created_at', '<=', $endDate);
        }

        $orders = $query->latest()->get();

        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="laporan_penjualan_rumah_bibit_' . date('Ymd_His') . '.csv"',
            'Pragma' => 'no-cache',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Expires' => '0',
        ];

        return response()->stream(function () use ($orders) {
            $handle = fopen('php://output', 'w');
            // UTF-8 BOM for Excel compatibility
            fprintf($handle, chr(0xEF) . chr(0xBB) . chr(0xBF));

            fputcsv($handle, [
                'No. Pesanan',
                'Tanggal',
                'Nama Pembeli',
                'No. WhatsApp',
                'Metode Pengiriman',
                'Alamat',
                'Item Pesanan',
                'Subtotal (Rp)',
                'Ongkir (Rp)',
                'Total (Rp)',
                'Status',
            ]);

            foreach ($orders as $order) {
                $itemList = [];
                foreach ($order->items as $it) {
                    $itemList[] = "{$it->product_name} x {$it->quantity}";
                }

                fputcsv($handle, [
                    $order->order_number,
                    $order->created_at->format('d/m/Y H:i'),
                    $order->customer_name,
                    $order->customer_phone,
                    $order->delivery_method === 'delivery' ? 'Dikirim' : 'Ambil di kebun',
                    $order->delivery_address ?? '-',
                    implode('; ', $itemList),
                    $order->subtotal,
                    $order->shipping_cost,
                    $order->total_amount,
                    $order->status,
                ]);
            }

            fclose($handle);
        }, 200, $headers);
    }
}
