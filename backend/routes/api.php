<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\PlantingGuideController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\SettingController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    // === PUBLIC ROUTES ===
    
    // Auth
    Route::post('/auth/login', [AuthController::class, 'login'])->middleware('throttle:10,1');

    // Public Settings & Info
    Route::get('/settings/public', [SettingController::class, 'publicSettings']);

    // Categories & Products
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/featured', [ProductController::class, 'featured']);
    Route::get('/products/{slug}', [ProductController::class, 'show']);

    // Planting Guides
    Route::get('/guides', [PlantingGuideController::class, 'index']);
    Route::get('/guides/{productId}', [PlantingGuideController::class, 'showByProduct']);

    // Orders & Checkout
    Route::post('/orders/validate-stock', [OrderController::class, 'validateStock']);
    Route::post('/orders', [OrderController::class, 'store'])->middleware('throttle:30,1');
    Route::patch('/orders/{id}/wa-redirected', [OrderController::class, 'markWaRedirected'])->whereNumber('id');
    Route::get('/orders/{orderNumber}', [OrderController::class, 'showByOrderNumber']);

    // Payments & Bank Accounts
    Route::get('/bank-accounts', [PaymentController::class, 'getBankAccounts']);
    Route::post('/payments/confirm', [PaymentController::class, 'confirmPayment'])->middleware('throttle:20,1');

    // === PROTECTED ADMIN ROUTES ===
    Route::middleware('auth:sanctum')->group(function () {
        // Auth session
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::put('/auth/profile', [AuthController::class, 'updateProfile']);
        Route::put('/auth/password', [AuthController::class, 'updatePassword']);
        Route::post('/auth/avatar', [AuthController::class, 'uploadAvatar']);
        Route::delete('/auth/avatar', [AuthController::class, 'deleteAvatar']);
        Route::post('/auth/revoke-all', [AuthController::class, 'revokeAllSessions']);

        // Dashboard
        Route::get('/admin/dashboard', [DashboardController::class, 'index']);

        // Products CRUD & Quick update
        Route::get('/admin/products', [ProductController::class, 'adminIndex']);
        Route::post('/admin/products/upload-image', [ProductController::class, 'uploadImage']);
        Route::patch('/admin/products/bulk-stock-price', [ProductController::class, 'bulkUpdateStockPrice']);
        Route::post('/admin/products', [ProductController::class, 'store']);
        Route::get('/admin/products/{id}', [ProductController::class, 'adminShow'])->whereNumber('id');
        Route::put('/admin/products/{id}', [ProductController::class, 'update'])->whereNumber('id');
        Route::post('/admin/products/{id}', [ProductController::class, 'update'])->whereNumber('id');
        Route::delete('/admin/products/{id}', [ProductController::class, 'destroy'])->whereNumber('id');

        // Orders Management
        Route::get('/admin/orders', [OrderController::class, 'adminIndex']);
        Route::post('/admin/orders/batch-delete', [OrderController::class, 'adminBatchDestroy']);
        Route::get('/admin/orders/{id}', [OrderController::class, 'adminShow'])->whereNumber('id');
        Route::patch('/admin/orders/{id}/status', [OrderController::class, 'adminUpdateStatus'])->whereNumber('id');
        Route::delete('/admin/orders/{id}', [OrderController::class, 'adminDestroy'])->whereNumber('id');

        // Payments Verification & Bank Accounts Management
        Route::get('/admin/bank-accounts', [PaymentController::class, 'adminGetBankAccounts']);
        Route::post('/admin/bank-accounts', [PaymentController::class, 'adminStoreBankAccount']);
        Route::put('/admin/bank-accounts/{id}', [PaymentController::class, 'adminUpdateBankAccount'])->whereNumber('id');
        Route::patch('/admin/bank-accounts/{id}/toggle-active', [PaymentController::class, 'adminToggleBankAccountActive'])->whereNumber('id');
        Route::delete('/admin/bank-accounts/{id}', [PaymentController::class, 'adminDestroyBankAccount'])->whereNumber('id');
        Route::post('/admin/payments/{id}/verify', [PaymentController::class, 'adminVerifyPayment'])->whereNumber('id');

        // Planting Guide CMS
        Route::put('/admin/guides/{productId}', [PlantingGuideController::class, 'adminSaveForProduct'])->whereNumber('productId');

        // Settings CMS
        Route::get('/admin/settings', [SettingController::class, 'adminSettings']);
        Route::put('/admin/settings', [SettingController::class, 'adminUpdateSettings']);
        Route::post('/admin/settings/upload-hero-image', [SettingController::class, 'uploadHeroImage']);
        Route::post('/admin/settings/upload-image', [SettingController::class, 'uploadHeroImage']);

        // Reports & Export
        Route::get('/admin/reports/sales', [ReportController::class, 'sales']);
        Route::get('/admin/reports/export-csv', [ReportController::class, 'exportCsv']);
    });
});
