<?php

namespace App\Services;

use App\Models\BusinessSetting;
use App\Models\Order;

class WhatsAppService
{
    public static function generateOrderUrl(Order $order): string
    {
        $rawPhone = BusinessSetting::get('whatsapp_number_clean', '6287763018810');
        // sanitize phone: remove leading 0 or +, ensure starts with 62
        $cleanPhone = preg_replace('/[^0-9]/', '', $rawPhone);
        if (str_starts_with($cleanPhone, '0')) {
            $cleanPhone = '62' . substr($cleanPhone, 1);
        }

        $message = self::formatOrderMessage($order);
        $encodedText = rawurlencode($message);

        return "https://wa.me/{$cleanPhone}?text={$encodedText}";
    }

    public static function formatOrderMessage(Order $order): string
    {
        $template = BusinessSetting::get('order_template');
        if (!$template) {
            $template = "Halo Pak Zainuri, saya mau pesan bibit:\n{items}\n\nNama: {customer_name}\nNomor WhatsApp: {customer_phone}\nCara terima: {delivery_method}\nAlamat: {delivery_address}\nCatatan: {notes}\n\nNomor Pesanan: {order_number}\nMohon info stok dan harganya. Terima kasih.";
        }

        $itemsText = "";
        foreach ($order->items as $item) {
            $variety = $item->variety_name ? " ({$item->variety_name})" : "";
            $size = $item->plant_size ? ", ukuran {$item->plant_size}" : "";
            $itemsText .= "• {$item->product_name}{$variety}{$size} x {$item->quantity}\n";
        }
        $itemsText = trim($itemsText);

        $deliveryMethod = $order->delivery_method === 'delivery' ? 'Dikirim' : 'Ambil di kebun';
        $address = $order->delivery_address ?: '-';
        $notes = $order->notes ?: '-';

        $replacements = [
            '{items}' => $itemsText,
            '{customer_name}' => $order->customer_name,
            '{customer_phone}' => $order->customer_phone,
            '{delivery_method}' => $deliveryMethod,
            '{delivery_address}' => $address,
            '{address}' => $address,
            '{notes}' => $notes,
            '{order_number}' => $order->order_number,
        ];

        return str_replace(array_keys($replacements), array_values($replacements), $template);
    }
}
