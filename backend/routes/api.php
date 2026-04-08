<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\Api\BorrowController;

Route::get('books', [BookController::class, 'index']);
Route::post('books', [BookController::class, 'store']);
Route::delete('books/{id}', [BookController::class, 'destroy']);

Route::post('borrow', [BorrowController::class, 'borrow']);
Route::post('return', [BorrowController::class, 'returnBook']);
Route::get('history', [BorrowController::class, 'history']);
Route::get('loans', [BorrowController::class, 'activeLoans']); // tambahan penting
