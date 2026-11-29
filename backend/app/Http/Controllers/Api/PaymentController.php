<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BankAccount;
use App\Models\Order;
use App\Models\Payment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PaymentController extends Controller
{
    public function getBankAccounts(): JsonResponse
    {
        $accounts = BankAccount::where('is_active', true)->get();

        return response()->json([
            'success' => true,
            'data' => $accounts,
        ]);
    }

    public function confirmPayment(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'order_number' => ['required', 'exists:orders,order_number'],
            'bank_account_id' => ['nullable', 'exists:bank_accounts,id'],
            'amount' => ['required', 'numeric', 'min:1'],
            'sender_name' => ['required', 'string', 'max:150'],
            'sender_bank' => ['nullable', 'string', 'max:100'],
            'proof_image' => ['required', 'file', 'image', 'mimes:jpeg,png,jpg,webp', 'max:3072'], // Max 3MB
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $order = Order::where('order_number', $validated['order_number'])->firstOrFail();

        // Save proof image securely
        $file = $request->file('proof_image');
        $fileName = 'proof_' . Str::random(24) . '.' . $file->getClientOriginalExtension();
        $filePath = $file->storeAs('proofs', $fileName, 'public');

        $payment = DB::transaction(function () use ($order, $validated, $filePath) {
            $payment = Payment::updateOrCreate(
                ['order_id' => $order->id],
                [
                    'bank_account_id' => $validated['bank_account_id'] ?? null,
                    'amount' => $validated['amount'],
                    'sender_name' => $validated['sender_name'],
                    'sender_bank' => $validated['sender_bank'] ?? null,
                    'proof_image' => '/storage/' . $filePath,
                    'status' => 'pending',
                    'admin_notes' => $validated['notes'] ?? null,
                ]
            );

            $order->update([
                'status' => 'waiting_verification',
            ]);

            return $payment;
        });

        return response()->json([
            'success' => true,
            'message' => 'Bukti transfer berhasil diunggah. Admin akan segera memverifikasi pembayaran Anda.',
            'data' => $payment->load('bankAccount'),
        ], 201);
    }

    // === ADMIN ENDPOINTS ===

    public function adminGetBankAccounts(): JsonResponse
    {
        $accounts = BankAccount::orderBy('is_active', 'desc')->orderBy('id', 'asc')->get();

        return response()->json([
            'success' => true,
            'data' => $accounts,
        ]);
    }

    public function adminStoreBankAccount(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'bank_name' => ['required', 'string', 'max:100'],
            'account_number' => ['required', 'string', 'max:50', 'unique:bank_accounts,account_number'],
            'account_holder' => ['required', 'string', 'max:150'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $account = BankAccount::create([
            'bank_name' => trim($validated['bank_name']),
            'account_number' => trim($validated['account_number']),
            'account_holder' => trim($validated['account_holder']),
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Rekening bank berhasil ditambahkan.',
            'data' => $account,
        ], 201);
    }

    public function adminUpdateBankAccount(Request $request, $id): JsonResponse
    {
        $account = BankAccount::findOrFail((int) $id);

        $validated = $request->validate([
            'bank_name' => ['required', 'string', 'max:100'],
            'account_number' => ['required', 'string', 'max:50', 'unique:bank_accounts,account_number,' . $account->id],
            'account_holder' => ['required', 'string', 'max:150'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $account->update([
            'bank_name' => trim($validated['bank_name']),
            'account_number' => trim($validated['account_number']),
            'account_holder' => trim($validated['account_holder']),
            'is_active' => $validated['is_active'] ?? $account->is_active,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Rekening bank berhasil diperbarui.',
            'data' => $account,
        ]);
    }

    public function adminToggleBankAccountActive($id): JsonResponse
    {
        $account = BankAccount::findOrFail((int) $id);
        $account->update([
            'is_active' => !$account->is_active,
        ]);

        return response()->json([
            'success' => true,
            'message' => $account->is_active ? 'Rekening berhasil diaktifkan.' : 'Rekening dinonaktifkan.',
            'data' => $account,
        ]);
    }

    public function adminDestroyBankAccount($id): JsonResponse
    {
        $account = BankAccount::findOrFail((int) $id);

        // Best Practice: Cegah penghapusan jika sudah terkait dengan bukti transfer pembayaran
        if ($account->payments()->exists()) {
            $account->update(['is_active' => false]);
            return response()->json([
                'success' => true,
                'message' => 'Rekening sudah memiliki riwayat transaksi, sehingga statusnya dinonaktifkan agar data pembukuan tetap aman.',
                'action_taken' => 'deactivated',
            ]);
        }

        $account->delete();

        return response()->json([
            'success' => true,
            'message' => 'Rekening bank berhasil dihapus permanen.',
            'action_taken' => 'deleted',
        ]);
    }

    public function adminVerifyPayment(Request $request, $id): JsonResponse
    {
        $payment = Payment::findOrFail((int) $id);

        $validated = $request->validate([
            'action' => ['required', 'in:approve,reject'],
            'admin_notes' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($payment, $validated, $request) {
            if ($validated['action'] === 'approve') {
                $payment->update([
                    'status' => 'verified',
                    'admin_notes' => $validated['admin_notes'] ?? null,
                    'verified_at' => now(),
                    'verified_by' => $request->user()->id,
                ]);

                $payment->order->update([
                    'status' => 'paid',
                ]);
            } else {
                $payment->update([
                    'status' => 'rejected',
                    'admin_notes' => $validated['admin_notes'] ?? 'Bukti transfer ditolak oleh admin.',
                    'verified_at' => now(),
                    'verified_by' => $request->user()->id,
                ]);

                $payment->order->update([
                    'status' => 'waiting_payment',
                ]);
            }
        });

        return response()->json([
            'success' => true,
            'message' => $validated['action'] === 'approve' ? 'Pembayaran berhasil diverifikasi.' : 'Pembayaran ditolak.',
            'data' => $payment->fresh(['order', 'bankAccount']),
        ]);
    }
}
