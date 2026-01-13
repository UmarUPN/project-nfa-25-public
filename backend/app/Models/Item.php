<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
    use HasFactory;

    protected $primaryKey = 'item_id';

    protected $fillable = [
        'category_id',
        'item_name',
        'description',
        'rental_price',
        'stock',
        'condition_status',
        'image_url',
    ];

    protected $appends = ['image_full_url'];


    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function rentalDetails()
    {
        return $this->hasMany(RentalDetail::class, 'item_id');
    }

    public function getImageFullUrlAttribute()
    {
        if (!$this->image_url) return null;

        if (filter_var($this->image_url, FILTER_VALIDATE_URL)) {
            return $this->image_url;
        }

        return url('storage/' . $this->image_url);
    }
}
