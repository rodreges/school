<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Bus;
use Illuminate\Http\Request;

class BusController extends Controller
{
    public function __construct()
    {
        // Require 'manage_transport' or 'view_transport' as appropriate
        $this->middleware('permission:view_transport')->only(['index', 'show']);
        $this->middleware('permission:manage_transport')->except(['index', 'show']);
    }

    public function index()
    {
        return Bus::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'route_name' => 'required|string',
            'driver_name' => 'required|string',
            'capacity' => 'numeric',
            'status' => 'in:en service,maintenance,hors service'
        ]);
        return response()->json(Bus::create($data), 201);
    }

    public function show(Bus $bus)
    {
        return $bus;
    }

    public function update(Request $request, Bus $bus)
    {
        $bus->update($request->all());
        return response()->json($bus);
    }

    public function destroy(Bus $bus)
    {
        $bus->delete();
        return response()->json(null, 204);
    }
}
