<?php

namespace App\Http\Controllers;

use App\Models\JobApplication;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function index(Request $request)
    {
        $query = JobApplication::with(['jobPosting', 'student']);
        
        if ($request->user()->role === 'student') {
            $query->where('student_id', $request->user()->id);
        } else if ($request->user()->role === 'recruiter') {
            $query->whereHas('jobPosting', function($q) use ($request) {
                $q->where('recruiter_id', $request->user()->id);
            });
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'job_posting_id' => 'required|exists:job_postings,id',
        ]);

        $application = JobApplication::firstOrCreate([
            'job_posting_id' => $request->job_posting_id,
            'student_id' => $request->user()->id,
        ], [
            'resume_url' => $request->resume_url ?? $request->user()->resume_url,
            'status' => 'applied',
        ]);

        return response()->json($application, 201);
    }

    public function show($id)
    {
        return JobApplication::with(['jobPosting', 'student'])->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $application = JobApplication::findOrFail($id);
        $application->update([
            'status' => $request->status
        ]);
        return response()->json($application);
    }
}
