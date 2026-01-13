<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ItemController;
use App\Http\Controllers\RentalController;
use App\Http\Controllers\RentalDetailController;
use App\Http\Controllers\ReturnItemController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


# Only Not Authenticated Routes
Route::middleware('guest')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});


# Public Routes
Route::apiResource('/categories', CategoryController::class)->only(['index', 'show']);
Route::apiResource('/items', ItemController::class)->only(['index', 'show']);


# Need Authentication Routes
Route::middleware(['auth:api'])->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);


    # Customer Routes
    Route::apiResource('/users', UserController::class)->only(['index', 'update', 'show']);


    Route::apiResource('/rentals', RentalController::class)
        ->only(['index', 'store', 'update', 'show']);
    Route::get('/rentals/user/{id}', [RentalController::class, 'getByUser']);



    Route::apiResource('/rental-details', RentalDetailController::class)->only(['index', 'store', 'update', 'show']);
    Route::apiResource('/return-items', ReturnItemController::class)->only(['index', 'store', 'update', 'show']);


    # Admin Routes
    Route::middleware(['role:admin'])->group(function () {
        Route::apiResource('/users', UserController::class)->only(['store', 'destroy']);

        Route::apiResource('/categories', CategoryController::class)->only(['store', 'update', 'destroy']);
        Route::apiResource('/items', ItemController::class)->only(['store', 'update', 'destroy']);

        Route::get('/rentals', [RentalController::class, 'getAll']);
        Route::put('/rentals/{id}/status', [RentalController::class, 'updateStatus']);
        Route::delete('/rentals/{id}', [RentalController::class, 'destroy']);

        Route::post('/rentals/{id}/return', [ReturnItemController::class, 'store']);
        Route::apiResource('/return-items', ReturnItemController::class)->only(['destroy']);
    });

});
