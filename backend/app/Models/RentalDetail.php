<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RentalDetail extends Model
{
    use HasFactory;

    protected $table = 'rental_details'; 
    protected $primaryKey = 'detail_id';

    protected $fillable = [
        'rental_id',
        'item_id',
        'quantity',
        'subtotal'
    ];

    public function rental()
    {
        return $this->belongsTo(Rental::class, 'rental_id', 'rental_id');
    }

    public function item()
    {
        return $this->belongsTo(Item::class, 'item_id');
    }
}
