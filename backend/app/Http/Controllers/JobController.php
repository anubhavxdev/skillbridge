<?php

namespace App\Http\Controllers;

use App\Models\JobPosting;
use Illuminate\Http\Request;

class JobController extends Controller
{
    public function index(Request $request)
    {
        return JobPosting::with('recruiter')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'required_skills' => 'required|string',
        ]);

        $job = JobPosting::create([
            'recruiter_id' => $request->user()->id,
            'title' => $request->title,
            'description' => $request->description,
            'required_skills' => $request->required_skills,
            'location' => $request->location,
            'salary' => $request->salary,
            'status' => 'open',
        ]);

        return response()->json($job, 201);
    }

    public function show($id)
    {
        $job = JobPosting::with('recruiter')->findOrFail($id);
        return response()->json($job);
    }

    public function update(Request $request, $id)
    {
        $job = JobPosting::findOrFail($id);

        if ($job->recruiter_id != $request->user()->id) {
            return response()->json(['message' => 'Unauthorized to modify this job.'], 403);
        }

        $job->update($request->all());
        return response()->json($job);
    }

    public function destroy(Request $request, $id)
    {
        $job = JobPosting::findOrFail($id);

        if ($job->recruiter_id != $request->user()->id) {
            return response()->json(['message' => 'Unauthorized to delete this job.'], 403);
        }

        $job->delete();
        return response()->json(['message' => 'Job deleted successfully.'], 200);
    }

    public function toggleStatus(Request $request, $id)
    {
        $job = JobPosting::findOrFail($id);

        if ($job->recruiter_id != $request->user()->id) {
            return response()->json(['message' => 'Unauthorized to modify this job.'], 403);
        }

        $job->status = $job->status === 'open' ? 'closed' : 'open';
        $job->save();

        return response()->json($job);
    }

    public function recommend(Request $request)
    {
        $userSkills = strtolower($request->user()->skills ?? '');
        $jobs = JobPosting::where('status', 'open')->get();

        $recommended = [];
        foreach ($jobs as $job) {
            $requiredSkills = strtolower($job->required_skills ?? '');
            
            // Simple string matching logic for interview-level enhancement
            $userSkillsArray = array_map('trim', explode(',', $userSkills));
            $jobSkillsArray = array_map('trim', explode(',', $requiredSkills));

            $matched = array_intersect($jobSkillsArray, $userSkillsArray);
            $missing = array_diff($jobSkillsArray, $userSkillsArray);
            
            $matchPercentage = count($jobSkillsArray) > 0 ? (count($matched) / count($jobSkillsArray)) * 100 : 0;

            if ($matchPercentage > 0) {
                $job->match_percentage = round($matchPercentage);
                $job->skill_gap = implode(', ', $missing);
                $recommended[] = $job;
            }
        }

        usort($recommended, fn($a, $b) => $b->match_percentage <=> $a->match_percentage);

        return response()->json($recommended);
    }

    public function saveJob(Request $request, $id)
    {
        $job = JobPosting::findOrFail($id);
        
        \DB::table('saved_jobs')->updateOrInsert([
            'user_id' => $request->user()->id,
            'job_posting_id' => $job->id
        ], [
            'created_at' => now(),
            'updated_at' => now()
        ]);

        return response()->json(['message' => 'Job saved successfully']);
    }

    public function unsaveJob(Request $request, $id)
    {
        $job = JobPosting::findOrFail($id);
        
        \DB::table('saved_jobs')->where('user_id', $request->user()->id)->where('job_posting_id', $job->id)->delete();

        return response()->json(['message' => 'Job removed from saved list']);
    }
    public function savedJobs(Request $request)
    {
        $savedJobIds = \DB::table('saved_jobs')->where('user_id', $request->user()->id)->pluck('job_posting_id');
        $jobs = JobPosting::whereIn('id', $savedJobIds)->get();
        return response()->json($jobs);
    }
}
