<?php

namespace App\Http\Controllers;

use App\Models\Item;
use App\Models\RentalDetail;
use App\Models\ReturnItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReturnItemController extends Controller
{
    public function index()
    {
        $returns = ReturnItem::with('rental.user')->get();
        return response()->json([
            'success' => true,
            'message' => 'List of Return Items',
            'data' => $returns
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'rental_id' => 'required|exists:rentals,rental_id',
            'return_date' => 'required|date',
            'condition_note' => 'nullable|string',
            'fine_amount' => 'nullable|numeric|min:0',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $rental = \App\Models\Rental::findOrFail($request->rental_id);

        $dueDate = new \Carbon\Carbon($rental->return_date);
        $returnDate = new \Carbon\Carbon($request->return_date);

        $lateDays = 0;
        if ($returnDate->greaterThan($dueDate)) {
            $lateDays = $returnDate->diffInDays($dueDate);
        }

        $finePerDay = 10000;
        $fineAmount = $lateDays * $finePerDay;

        $returnItem = ReturnItem::create([
            'rental_id' => $request->rental_id,
            'return_date' => $request->return_date,
            'condition_note' => $request->condition_note,
            'fine_amount' => $fineAmount,
        ]);

        $rentalDetails = RentalDetail::where('rental_id', $request->rental_id)->get();
        foreach ($rentalDetails as $detail) {
            $item = Item::find($detail->item_id);
            $item->stock += $detail->quantity;
            $item->save();
        }

        $rental->status = "Dikembalikan";
        $rental->save();

        return response()->json([
            'success' => true,
            'message' => 'Return success. Denda dihitung otomatis.',
            'late_days' => $lateDays,
            'fine' => $fineAmount,
            'data' => $returnItem
        ]);
    }

    public function show($id)
    {
        $returnItem = ReturnItem::with('rental.user')->find($id);
        if (!$returnItem) {
            return response()->json(['success' => false, 'message' => 'Return item not found'], 404);
        }

        return response()->json(['success' => true, 'data' => $returnItem]);
    }

    public function update(Request $request, $id)
    {
        $returnItem = ReturnItem::find($id);
        if (!$returnItem) {
            return response()->json(['success' => false, 'message' => 'Return item not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'return_date' => 'sometimes|date',
            'condition_note' => 'nullable|string',
            'fine_amount' => 'sometimes|numeric|min:0',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $returnItem->update($validator->validated());

        return response()->json([
            'success' => true,
            'message' => 'Return item updated successfully!',
            'data' => $returnItem
        ]);
    }

    public function destroy($id)
    {
        $returnItem = ReturnItem::find($id);
        if (!$returnItem) {
            return response()->json(['success' => false, 'message' => 'Return item not found'], 404);
        }

        $returnItem->delete();
        return response()->json(['success' => true, 'message' => 'Return item deleted successfully!']);
    }
}
