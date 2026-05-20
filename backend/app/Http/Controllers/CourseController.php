<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    public function index()
    {
        return Course::with('createdBy')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string',
        ]);

        $course = Course::create([
            'title' => $request->title,
            'description' => $request->description,
            'category' => $request->category,
            'thumbnail' => $request->thumbnail,
            'video_url' => $request->video_url,
            'created_by' => $request->user()->id,
        ]);

        return response()->json($course, 201);
    }

    public function show(Course $course)
    {
        return $course->load('createdBy');
    }

    public function update(Request $request, Course $course)
    {
        $course->update($request->all());
        return response()->json($course);
    }

    public function destroy(Course $course)
    {
        $course->delete();
        return response()->json(null, 204);
    }

    public function enroll(Request $request, Course $course)
    {
        $enrollment = Enrollment::firstOrCreate([
            'student_id' => $request->user()->id,
            'course_id' => $course->id,
        ]);

        return response()->json($enrollment, 201);
    }

    public function myEnrollments(Request $request)
    {
        $enrollments = Enrollment::with('course')->where('student_id', $request->user()->id)->get();
        return response()->json($enrollments);
    }
}
