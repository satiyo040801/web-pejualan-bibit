<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariety;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Product::with(['category', 'primaryImage', 'varieties'])
            ->where('is_active', true);

        // Search
        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Category filter
        if ($categorySlug = $request->query('category')) {
            if ($categorySlug !== 'semua') {
                $query->whereHas('category', function ($q) use ($categorySlug) {
                    $q->where('slug', $categorySlug);
                });
            }
        }

        // Min/Max Price filter
        if ($minPrice = $request->query('min_price')) {
            $query->where('price_min', '>=', floatval($minPrice));
        }
        if ($maxPrice = $request->query('max_price')) {
            $query->where('price_min', '<=', floatval($maxPrice));
        }

        // Sorting
        $sort = $request->query('sort', 'newest');
        switch ($sort) {
            case 'price_asc':
                $query->orderBy('price_min', 'asc');
                break;
            case 'price_desc':
                $query->orderBy('price_min', 'desc');
                break;
            case 'stock_desc':
                $query->orderBy('stock', 'desc');
                break;
            default:
                $query->latest();
                break;
        }

        $perPage = intval($request->query('per_page', 12));
        $products = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $products->items(),
            'meta' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ],
        ]);
    }

    public function featured(): JsonResponse
    {
        $products = Product::with(['category', 'primaryImage', 'varieties'])
            ->where('is_active', true)
            ->where('is_featured', true)
            ->take(6)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $products,
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::with([
            'category',
            'primaryImage',
            'images',
            'varieties',
            'plantingGuides' => function ($q) {
                $q->orderBy('step_number');
            }
        ])->where('slug', $slug)->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $product,
        ]);
    }

    // === ADMIN ENDPOINTS ===

    public function adminIndex(Request $request): JsonResponse
    {
        $query = Product::with(['category', 'primaryImage', 'images', 'varieties']);

        if ($search = $request->query('search')) {
            $query->where('name', 'like', "%{$search}%");
        }

        if ($cat = $request->query('category')) {
            if ($cat !== 'semua') {
                $query->whereHas('category', function ($q) use ($cat) {
                    $q->where('slug', $cat);
                });
            }
        }

        $products = $query->orderBy('id', 'asc')->paginate(50);

        return response()->json([
            'success' => true,
            'data' => $products->items(),
            'meta' => [
                'total' => $products->total(),
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
            ],
        ]);
    }

    public function adminShow($id): JsonResponse
    {
        $product = Product::with(['category', 'images', 'varieties', 'plantingGuides'])
            ->findOrFail((int) $id);

        return response()->json([
            'success' => true,
            'data' => $product,
        ]);
    }

    /**
     * Upload single product image file to public storage disk and return public path.
     */
    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => ['required', 'file', 'image', 'mimes:jpeg,png,jpg,webp', 'max:5120'], // Max 5MB
        ]);

        $file = $request->file('image');
        $fileName = 'prod_' . time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
        
        // Pastikan direktori public/products tersedia
        \Illuminate\Support\Facades\Storage::disk('public')->makeDirectory('products');
        $path = $file->storeAs('products', $fileName, 'public');

        $publicUrl = '/storage/' . $path;

        return response()->json([
            'success' => true,
            'message' => 'Foto produk berhasil diunggah.',
            'url' => $publicUrl,
            'path' => $publicUrl,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'price_min' => ['required', 'numeric', 'min:0'],
            'price_max' => ['nullable', 'numeric', 'min:0'],
            'base_price' => ['nullable', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'plant_size' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'is_active' => ['boolean'],
            'is_featured' => ['boolean'],
            'varieties' => ['nullable', 'array'],
            'varieties.*' => ['string'],
            'images' => ['nullable', 'array'],
        ]);

        $slug = Str::slug($validated['name']);
        $originalSlug = $slug;
        $counter = 1;
        while (Product::where('slug', $slug)->exists()) {
            $slug = "{$originalSlug}-" . (++$counter);
        }

        $product = DB::transaction(function () use ($validated, $slug) {
            $product = Product::create([
                'category_id' => $validated['category_id'] ?? null,
                'name' => $validated['name'],
                'slug' => $slug,
                'price_min' => $validated['price_min'],
                'price_max' => $validated['price_max'] ?? $validated['price_min'],
                'base_price' => $validated['base_price'] ?? $validated['price_min'],
                'stock' => $validated['stock'],
                'plant_size' => $validated['plant_size'] ?? 'Sedang',
                'description' => $validated['description'] ?? null,
                'is_active' => $validated['is_active'] ?? true,
                'is_featured' => $validated['is_featured'] ?? false,
            ]);

            // Save varieties
            if (!empty($validated['varieties'])) {
                foreach ($validated['varieties'] as $vName) {
                    if (trim($vName)) {
                        ProductVariety::create([
                            'product_id' => $product->id,
                            'name' => trim($vName),
                            'additional_price' => 0,
                            'stock' => intval($product->stock / max(1, count($validated['varieties']))),
                        ]);
                    }
                }
            }

            // Save images if any path provided
            if (!empty($validated['images'])) {
                $filteredImages = array_values(array_filter($validated['images']));
                foreach ($filteredImages as $idx => $path) {
                    ProductImage::create([
                        'product_id' => $product->id,
                        'image_path' => $path,
                        'is_primary' => $idx === 0,
                        'sort_order' => $idx,
                    ]);
                }
            }

            return $product;
        });

        return response()->json([
            'success' => true,
            'message' => 'Produk berhasil ditambahkan.',
            'data' => $product->load(['category', 'varieties', 'images', 'primaryImage']),
        ], 201);
    }

    public function update(Request $request, $id): JsonResponse
    {
        $product = Product::findOrFail((int) $id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'price_min' => ['required', 'numeric', 'min:0'],
            'price_max' => ['nullable', 'numeric', 'min:0'],
            'base_price' => ['nullable', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'plant_size' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'is_active' => ['boolean'],
            'is_featured' => ['boolean'],
            'varieties' => ['nullable', 'array'],
            'images' => ['nullable', 'array'],
        ]);

        DB::transaction(function () use ($product, $validated) {
            // Update slug jika nama berubah
            if ($product->name !== $validated['name']) {
                $slug = Str::slug($validated['name']);
                $originalSlug = $slug;
                $counter = 1;
                while (Product::where('slug', $slug)->where('id', '!=', $product->id)->exists()) {
                    $slug = "{$originalSlug}-" . (++$counter);
                }
                $product->slug = $slug;
            }

            $product->update([
                'category_id' => $validated['category_id'] ?? $product->category_id,
                'name' => $validated['name'],
                'price_min' => $validated['price_min'],
                'price_max' => $validated['price_max'] ?? $validated['price_min'],
                'base_price' => $validated['base_price'] ?? $validated['price_min'],
                'stock' => $validated['stock'],
                'plant_size' => $validated['plant_size'] ?? $product->plant_size,
                'description' => $validated['description'] ?? $product->description,
                'is_active' => $validated['is_active'] ?? $product->is_active,
                'is_featured' => $validated['is_featured'] ?? $product->is_featured,
            ]);

            // Sync varieties if passed
            if (isset($validated['varieties'])) {
                $product->varieties()->delete();
                foreach ($validated['varieties'] as $vName) {
                    if (trim($vName)) {
                        ProductVariety::create([
                            'product_id' => $product->id,
                            'name' => trim($vName),
                            'additional_price' => 0,
                            'stock' => intval($product->stock / max(1, count($validated['varieties']))),
                        ]);
                    }
                }
            }

            // Sync images if passed
            if (isset($validated['images'])) {
                $product->images()->delete();
                $filteredImages = array_values(array_filter($validated['images']));
                foreach ($filteredImages as $idx => $path) {
                    ProductImage::create([
                        'product_id' => $product->id,
                        'image_path' => $path,
                        'is_primary' => $idx === 0,
                        'sort_order' => $idx,
                    ]);
                }
            }
        });

        return response()->json([
            'success' => true,
            'message' => 'Produk berhasil diperbarui.',
            'data' => $product->fresh(['category', 'varieties', 'images', 'primaryImage']),
        ]);
    }

    public function bulkUpdateStockPrice(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'items' => ['required', 'array'],
            'items.*.id' => ['required', 'exists:products,id'],
            'items.*.stock' => ['required', 'integer', 'min:0'],
            'items.*.price_min' => ['required', 'numeric', 'min:0'],
            'items.*.price_max' => ['nullable', 'numeric', 'min:0'],
        ]);

        DB::transaction(function () use ($validated) {
            foreach ($validated['items'] as $item) {
                Product::where('id', $item['id'])->update([
                    'stock' => $item['stock'],
                    'price_min' => $item['price_min'],
                    'price_max' => $item['price_max'] ?? $item['price_min'],
                    'base_price' => $item['price_min'],
                ]);
            }
        });

        return response()->json([
            'success' => true,
            'message' => 'Stok dan harga seluruh produk berhasil diperbarui.',
        ]);
    }

    public function destroy($id): JsonResponse
    {
        $product = Product::findOrFail((int) $id);
        $product->delete();

        return response()->json([
            'success' => true,
            'message' => 'Produk berhasil dihapus.',
        ]);
    }
}
