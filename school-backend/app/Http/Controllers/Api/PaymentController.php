<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function __construct()
    {
        // Require 'manage_finances' for all payment routes
        $this->middleware('permission:manage_finances');
    }

    public function index()
    {
        return Payment::with('student')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'student_id' => 'required|exists:students,id',
            'amount' => 'required|numeric',
            'status' => 'in:en attente,payé',
            'due_date' => 'nullable|date',
            'paid_at' => 'nullable|date'
        ]);
        return response()->json(Payment::create($data), 201);
    }

    public function show(Payment $payment)
    {
        return $payment->load('student');
    }

    public function update(Request $request, Payment $payment)
    {
        $payment->update($request->all());
        return response()->json($payment);
    }

    public function destroy(Payment $payment)
    {
        $payment->delete();
        return response()->json(null, 204);
    }
}
