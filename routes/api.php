<?php

use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/companies/{company}', [\App\Http\Controllers\Api\CompanyApiController::class, 'show']);
});
