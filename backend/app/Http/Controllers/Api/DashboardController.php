<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $totalProducts = Product::count();
        $totalStock = Product::sum('stock');
        $activeProducts = Product::where('is_active', true)->count();
        // Products needing completion (stock is 0 or price_min is 0 or description is empty)
        $incompleteProducts = Product::where('stock', 0)
            ->orWhere('price_min', 0)
            ->orWhereNull('description')
            ->get(['id', 'name', 'stock', 'price_min']);

        $totalOrders = Order::count();
        $totalRevenue = Order::where('status', 'paid')->orWhere('status', 'completed')->sum('total_amount');
        $pendingOrders = Order::where('status', 'pending')->count();
        $waitingVerification = Order::where('status', 'waiting_verification')->count();

        // Recent products for quick stock & price overview in dashboard
        $recentProducts = Product::with(['primaryImage', 'category'])
            ->orderBy('id', 'asc')
            ->take(10)
            ->get();

        // Recent 5 orders
        $recentOrders = Order::with('items')->latest()->take(5)->get();

        return response()->json([
            'success' => true,
            'data' => [
                'stats' => [
                    'total_products' => $totalProducts,
                    'total_stock' => $totalStock,
                    'active_products' => $activeProducts,
                    'incomplete_count' => $incompleteProducts->count(),
                    'total_orders' => $totalOrders,
                    'total_revenue' => $totalRevenue,
                    'pending_orders' => $pendingOrders,
                    'waiting_verification' => $waitingVerification,
                ],
                'incomplete_products' => $incompleteProducts,
                'products_overview' => $recentProducts,
                'recent_orders' => $recentOrders,
            ],
        ]);
    }
}
