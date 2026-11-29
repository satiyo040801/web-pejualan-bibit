<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use App\Services\OrderService;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('orders:cleanup-expired {--hours=24}', function () {
    $hours = intval($this->option('hours') ?: 24);
    $this->info("Memeriksa pesanan pending yang melebihi {$hours} jam...");
    $count = OrderService::cleanupExpiredPendingOrders($hours);
    $this->info("Berhasil membatalkan dan mengembalikan stok fisik untuk {$count} pesanan kedaluwarsa.");
})->purpose('Membatalkan pesanan pending yang melewati batas waktu standar e-commerce (24 jam) dan mengembalikan stok fisik');

