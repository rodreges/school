<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SchoolClass;
use Illuminate\Http\Request;

class SchoolClassController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:view_classes')->only(['index', 'show']);
        $this->middleware('permission:manage_classes')->except(['index', 'show']);
    }

    public function index()
    {
        return SchoolClass::with(['teacher', 'students'])->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'level' => 'required|string',
            'capacity' => 'numeric',
            'teacher_id' => 'nullable|exists:users,id'
        ]);
        return response()->json(SchoolClass::create($data), 201);
    }

    public function show(SchoolClass $schoolClass)
    {
        return $schoolClass->load('teacher', 'students');
    }

    public function update(Request $request, SchoolClass $schoolClass)
    {
        $schoolClass->update($request->all());
        return response()->json($schoolClass);
    }

    public function destroy(SchoolClass $schoolClass)
    {
        $schoolClass->delete();
        return response()->json(null, 204);
    }
}
