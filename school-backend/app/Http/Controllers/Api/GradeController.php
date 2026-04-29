<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Grade;
use Illuminate\Http\Request;

class GradeController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:view_grades')->only(['index', 'show']);
        $this->middleware('permission:manage_grades')->except(['index', 'show']);
    }

    public function index()
    {
        return Grade::with(['student', 'teacher'])->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'student_id' => 'required|exists:students,id',
            'teacher_id' => 'nullable|exists:users,id',
            'subject' => 'required|string',
            'score' => 'required|numeric|between:0,20',
            'recorded_at' => 'nullable|date'
        ]);
        return response()->json(Grade::create($data), 201);
    }

    public function show(Grade $grade)
    {
        return $grade->load('student', 'teacher');
    }

    public function update(Request $request, Grade $grade)
    {
        $grade->update($request->all());
        return response()->json($grade);
    }

    public function destroy(Grade $grade)
    {
        $grade->delete();
        return response()->json(null, 204);
    }
}
