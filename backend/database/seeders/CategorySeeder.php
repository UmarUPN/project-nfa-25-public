<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        Category::insert([
            [
                'name' => 'Tenda',
                'description' => 'Peralatan utama untuk tempat berlindung saat berkemah'
            ],
            [
                'name' => 'Cooking Set',
                'description' => 'Kantong tidur agar tetap hangat saat malam di alam terbuka'
            ],
            [
                'name' => 'Kompor',
                'description' => 'Peralatan memasak portable untuk kegiatan outdoor'
            ],
            [
                'name' => 'Bag',
                'description' => 'Alas tidur agar lebih nyaman saat berkemah'
            ],
            [
                'name' => 'Kursi Lipat',
                'description' => 'Sumber penerangan untuk malam hari di area perkemahan'
            ],
        ]);
    }
}
