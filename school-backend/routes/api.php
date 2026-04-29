<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\StudentController;
use App\Http\Controllers\Api\TeacherController;
use App\Http\Controllers\Api\SchoolClassController;
use App\Http\Controllers\Api\GradeController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\BusController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    
    // API Resources automatically handle CRUD endpoints.
    // Middleware checks are inside the constructors of these controllers.
    
    Route::apiResource('students', StudentController::class);
    Route::apiResource('classes', SchoolClassController::class);
    Route::apiResource('teachers', TeacherController::class);
    Route::apiResource('grades', GradeController::class);
    Route::apiResource('payments', PaymentController::class);
    Route::apiResource('buses', BusController::class);
});
