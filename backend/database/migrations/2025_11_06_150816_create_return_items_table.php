<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void {
        Schema::create('return_items', function (Blueprint $table) {
            $table->id('return_id');
            $table->unsignedBigInteger('rental_id');
            $table->date('return_date');
            $table->text('condition_note')->nullable();
            $table->decimal('fine_amount', 10, 2)->default(0);
            $table->timestamps();

            // Foreign key
            $table->foreign('rental_id')
                  ->references('rental_id')
                  ->on('rentals')
                  ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('return_items');
    }
};
