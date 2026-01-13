<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Item;

class ItemSeeder extends Seeder
{
    public function run(): void
    {
        Item::insert([
            [
                'category_id' => 1,
                'item_name' => 'Tenda Dome 4 Orang',
                'description' => 'Tenda dome untuk 4 orang, tahan air',
                'rental_price' => 75000,
                'stock' => 10,
                'condition_status' => 'baik',
                'image_url' => 'tenda.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'category_id' => 3,
                'item_name' => 'Cooking',
                'description' => 'Kompor gas kecil untuk camping',
                'rental_price' => 25000,
                'stock' => 15,
                'condition_status' => 'baru',
                'image_url' => 'kompor.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'category_id' => 5,
                'item_name' => 'Kursi Lipat',
                'description' => 'Kursi lipat yang bisa di lipat dan dibawa dengan mudah',
                'rental_price' => 20000,
                'stock' => 20,
                'condition_status' => 'baik',
                'image_url' => 'kursi2.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'category_id' => 4,
                'item_name' => 'Carrier 20kg',
                'description' => 'Bag Carrier yang bisa memuat 20kg',
                'rental_price' => 20000,
                'stock' => 20,
                'condition_status' => 'baik',
                'image_url' => 'carrier.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
