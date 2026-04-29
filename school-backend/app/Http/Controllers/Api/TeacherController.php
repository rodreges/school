<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Teacher;
use Illuminate\Http\Request;

class TeacherController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:view_teachers')->only(['index', 'show']);
        $this->middleware('permission:manage_teachers')->except(['index', 'show']);
    }

    public function index()
    {
        return Teacher::with('user')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6',
            'phone' => 'nullable|string',
            'subject' => 'required|string',
            'work_hours' => 'numeric'
        ]);

        $user = \App\Models\User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => \Illuminate\Support\Facades\Hash::make($request->password),
        ]);
        $user->assignRole('enseignant');

        $teacher = Teacher::create([
            'user_id' => $user->id,
            'phone' => $request->phone,
            'subject' => $request->subject,
            'work_hours' => $request->work_hours ?? 32
        ]);

        return response()->json($teacher->load('user'), 201);
    }

    public function show(Teacher $teacher)
    {
        return $teacher->load('user');
    }

    public function update(Request $request, Teacher $teacher)
    {
        $teacher->update($request->all());
        return response()->json($teacher);
    }

    public function destroy(Teacher $teacher)
    {
        $teacher->delete();
        return response()->json(null, 204);
    }
}
