<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PlantingGuide;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PlantingGuideController extends Controller
{
    public function index(): JsonResponse
    {
        $productsWithGuides = Product::with(['plantingGuides' => function ($q) {
            $q->orderBy('step_number');
        }])->where('is_active', true)->get();

        return response()->json([
            'success' => true,
            'data' => $productsWithGuides,
        ]);
    }

    public function showByProduct($productId): JsonResponse
    {
        $product = Product::with(['plantingGuides' => function ($q) {
            $q->orderBy('step_number');
        }])->findOrFail((int) $productId);

        $plantingSteps = $product->plantingGuides->where('type', 'planting')->values();
        $maintenanceSteps = $product->plantingGuides->where('type', 'maintenance')->values();

        return response()->json([
            'success' => true,
            'data' => [
                'product' => $product,
                'planting' => $plantingSteps,
                'maintenance' => $maintenanceSteps,
            ],
        ]);
    }

    public function adminSaveForProduct(Request $request, $productId): JsonResponse
    {
        $product = Product::findOrFail((int) $productId);

        $validated = $request->validate([
            'type' => ['required', 'in:planting,maintenance'],
            'steps' => ['present', 'array'],
            'steps.*.step_number' => ['required', 'integer', 'min:1'],
            'steps.*.title' => ['required', 'string', 'max:255'],
            'steps.*.description' => ['required', 'string'],
        ]);

        DB::transaction(function () use ($product, $validated) {
            // Delete existing steps for this type
            PlantingGuide::where('product_id', $product->id)
                ->where('type', $validated['type'])
                ->delete();

            foreach ($validated['steps'] as $idx => $step) {
                if (trim($step['title']) || trim($step['description'])) {
                    PlantingGuide::create([
                        'product_id' => $product->id,
                        'type' => $validated['type'],
                        'step_number' => $idx + 1,
                        'title' => trim($step['title']),
                        'description' => trim($step['description']),
                    ]);
                }
            }
        });

        return response()->json([
            'success' => true,
            'message' => "Panduan {$validated['type']} untuk {$product->name} berhasil disimpan.",
            'data' => $product->fresh(['plantingGuides']),
        ]);
    }
}
