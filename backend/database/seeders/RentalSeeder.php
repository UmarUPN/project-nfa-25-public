<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Rental;

class RentalSeeder extends Seeder
{
    public function run(): void
    {
        Rental::create([
            'user_id' => 2,
            'phone_number' => '089876543210',
            'rental_date' => '2025-11-01',
            'return_date' => '2025-11-05',
            'total_price' => 125000,
            'status' => 'approved',
        ]);
    }
}

