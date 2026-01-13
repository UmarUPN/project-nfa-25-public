<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Andi Saputra',
            'email' => 'andi@example.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Budi Santoso',
            'email' => 'budi@example.com',
            'password' => bcrypt('password123'),
            'role' => 'customer',
        ]);

        User::create([
            'name' => 'Citra Dewi',
            'email' => 'citra@example.com',
            'password' => bcrypt('password123'),
            'role' => 'customer',
        ]);

        User::create([
            'name' => 'Dedi Pratama',
            'email' => 'dedi@example.com',
            'password' => bcrypt('password123'),
            'role' => 'customer',
        ]);

        User::create([
            'name' => 'Eka Lestari',
            'email' => 'eka@example.com',
            'password' => bcrypt('password123'),
            'role' => 'customer',
        ]);
    }
}
