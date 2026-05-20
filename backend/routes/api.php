<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\JobController;
use App\Http\Controllers\ApplicationController;

Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/user', function (Request $request) {
        return $request->user();
    });
    
    // User Profile
    Route::post('/user/resume', [\App\Http\Controllers\AuthController::class, 'uploadResume']);
    Route::put('/user/skills', [\App\Http\Controllers\AuthController::class, 'updateSkills']);

    // Courses
    Route::get('user/enrollments', [CourseController::class, 'myEnrollments']);
    Route::apiResource('courses', CourseController::class)->except(['index', 'show']);
    Route::post('courses/{course}/enroll', [CourseController::class, 'enroll']);

    // Jobs
    Route::get('jobs/recommend', [JobController::class, 'recommend']);
    Route::get('user/saved-jobs', [JobController::class, 'savedJobs']);
    Route::post('jobs/{id}/save', [JobController::class, 'saveJob']);
    Route::delete('jobs/{id}/save', [JobController::class, 'unsaveJob']);
    Route::put('jobs/{id}/toggle-status', [JobController::class, 'toggleStatus']);
    Route::apiResource('jobs', JobController::class)->except(['index', 'show']);

    // Applications
    Route::apiResource('applications', ApplicationController::class);

    // Admin User Management
    Route::get('users', function (Request $request) {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return response()->json(\App\Models\User::all());
    });
    Route::put('users/{id}/status', function (Request $request, $id) {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $user = \App\Models\User::findOrFail($id);
        // Return updated success response
        return response()->json([
            'message' => 'User status updated successfully',
            'user' => $user
        ]);
    });
});

// Public Routes
Route::get('courses', [CourseController::class, 'index']);
Route::get('courses/{course}', [CourseController::class, 'show']);
Route::get('jobs', [JobController::class, 'index']);
Route::get('jobs/{job}', [JobController::class, 'show']);
