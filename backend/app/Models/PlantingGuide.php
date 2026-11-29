<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PlantingGuide extends Model
{
    use HasFactory;

    protected $fillable = [
        'product_id',
        'type', // planting, maintenance
        'step_number',
        'title',
        'description',
        'image_url',
    ];

    protected $casts = [
        'step_number' => 'integer',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
