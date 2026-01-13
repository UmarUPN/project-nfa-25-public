<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ReturnItem;

class ReturnItemSeeder extends Seeder
{
    public function run(): void
    {
        ReturnItem::create([
            'rental_id' => 1,
            'return_date' => '2025-11-05',
            'condition_note' => 'Semua barang dikembalikan dalam kondisi baik',
            'fine_amount' => 0,
        ]);
    }
}

