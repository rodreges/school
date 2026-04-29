<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    public function __construct()
    {
        // Require 'view_students' for reading
        $this->middleware('permission:view_students')->only(['index', 'show']);
        // Require 'manage_students' for writing
        $this->middleware('permission:manage_students')->except(['index', 'show']);
    }

    public function index()
    {
        return Student::with('schoolClass')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'school_class_id' => 'nullable|exists:school_classes,id',
            'status' => 'in:présent,absent,retard',
            'enrollment_date' => 'nullable|date'
        ]);

        return response()->json(Student::create($data), 201);
    }

    public function show(Student $student)
    {
        return $student->load('schoolClass', 'grades', 'payments');
    }

    public function update(Request $request, Student $student)
    {
        $student->update($request->all());
        return response()->json($student);
    }

    public function destroy(Student $student)
    {
        $student->delete();
        return response()->json(null, 204);
    }
}
