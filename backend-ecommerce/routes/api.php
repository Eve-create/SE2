<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\ProductController;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\ProductListController;
use App\Http\Controllers\DonationController;



// 🔹 Authentication
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::post('/donation', [DonationController::class, 'store']);

// 🔹 Public product routes
Route::get('products', [ProductController::class, 'index']);
Route::get('/productlist', [ProductListController::class, 'index']);
Route::get('/donation', [DonationController::class, 'index']);
Route::get('products/{product}', [ProductController::class, 'show']);
Route::get('/productlist/{id}', [ProductListController::class, 'show']);


// 🔹 Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('products', [ProductController::class, 'store']);
    Route::put('products/{product}', [ProductController::class, 'update']);
    Route::delete('products/{product}', [ProductController::class, 'destroy']);

    Route::post('logout', [AuthController::class, 'logout']);
});
