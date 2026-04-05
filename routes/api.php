<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SiswaPengaduanController;

Route::middleware(['auth:sanctum'])->group(function () {

    Route::prefix('siswa/pengaduan')->group(function () {
        Route::get('/', [SiswaPengaduanController::class, 'index']);
        Route::post('/', [SiswaPengaduanController::class, 'store']);
        Route::get('/{id}', [SiswaPengaduanController::class, 'show']);
        Route::get('/{id}/status', [SiswaPengaduanController::class, 'getStatus']);
        Route::get('/{id}/feedback', [SiswaPengaduanController::class, 'getFeedback']);
        Route::get('/{id}/riwayat', [SiswaPengaduanController::class, 'getRiwayat']);
    });

    Route::get('/kategori', [SiswaPengaduanController::class, 'getKategori']);
});