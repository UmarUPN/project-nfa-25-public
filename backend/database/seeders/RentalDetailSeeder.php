<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\RentalDetail;

class RentalDetailSeeder extends Seeder
{
    public function run(): void
    {
        RentalDetail::create([
            'rental_id' => 1,
            'item_id' => 1,
            'quantity' => 1,
            'subtotal' => 75000,
        ]);

        RentalDetail::create([
            'rental_id' => 1,
            'item_id' => 2,
            'quantity' => 1,
            'subtotal' => 50000,
        ]);
    }
}

