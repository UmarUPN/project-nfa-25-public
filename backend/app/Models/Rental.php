<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rental extends Model
{
    use HasFactory;

     protected $primaryKey = 'rental_id';

    protected $fillable = [
        'user_id',
        'phone_number',
        'rental_date',
        'return_date',
        'total_price',
        'status',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function rentalDetails()
    {
        return $this->hasMany(RentalDetail::class, 'rental_id', 'rental_id');
    }

    public function returns()
    {
        return $this->hasOne(ReturnItem::class, 'rental_id');
    }


}
