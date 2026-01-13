<?php

namespace App\Http\Controllers;

use App\Models\RentalDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RentalDetailController extends Controller
{
    public function index()
    {
        $details = RentalDetail::with(['rental.user', 'item'])->get();
        return response()->json([
            'success' => true,
            'message' => 'List of Rental Details',
            'data' => $details
        ]);
    }

    public function store(Request $request)
    {
        $detail = RentalDetail::create([
            'rental_id' => $request->rental_id,
            'item_id' => $request->item_id,
            'quantity' => $request->quantity,
            'subtotal' => $request->subtotal,
        ]);

        return response()->json([
            'success' => true,
            'data' => $detail
        ]);
    }

    public function show($id)
    {
        $detail = RentalDetail::with(['rental.user', 'item'])->find($id);
        if (!$detail) {
            return response()->json(['success' => false, 'message' => 'Rental detail not found'], 404);
        }

        return response()->json(['success' => true, 'data' => $detail]);
    }

    public function update(Request $request, $id)
    {
        $detail = RentalDetail::find($id);
        if (!$detail) {
            return response()->json(['success' => false, 'message' => 'Rental detail not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'quantity' => 'sometimes|integer|min:1',
            'subtotal' => 'sometimes|numeric|min:0',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $detail->update($validator->validated());

        return response()->json([
            'success' => true,
            'message' => 'Rental detail updated successfully!',
            'data' => $detail
        ]);
    }

    public function destroy($id)
    {
        $detail = RentalDetail::find($id);
        if (!$detail) {
            return response()->json(['success' => false, 'message' => 'Rental detail not found'], 404);
        }

        $detail->delete();
        return response()->json(['success' => true, 'message' => 'Rental detail deleted successfully!']);
    }
}
