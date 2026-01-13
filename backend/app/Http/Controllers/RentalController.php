<?php

namespace App\Http\Controllers;

use App\Models\Item;
use App\Models\Rental;
use App\Models\RentalDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RentalController extends Controller
{
   public function index()
    {
        $user = auth()->user();

        $rentals = Rental::with('user')
                    ->where('user_id', $user->id)
                    ->latest()
                    ->get();

        $this->updateOverdueStatus($rentals);

        return response()->json([
            'data' => $rentals
        ]);
    }

    public function getAll()
    {
        $rentals = Rental::with('user')->latest()->get();

        $this->updateOverdueStatus($rentals);

        return response()->json([
            'data' => $rentals
        ]);
    }

    public function getByUser($id)
    {
        $rentals = Rental::with('user')
                    ->where('user_id', $id)
                    ->get();

        $this->updateOverdueStatus($rentals);

        return response()->json([
            'status' => true,
            'data' => $rentals
        ]);
    }

    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'user_id' => 'required|integer',
                'phone_number' => 'required|string',
                'rental_date' => 'required|date',
                'return_date' => 'required|date|after_or_equal:rental_date',
                'total_price' => 'required|numeric',
                'status' => 'required|string',

                'items' => 'required|array|min:1',
                'items.*.item_id' => 'required|integer',
                'items.*.quantity' => 'required|integer|min:1',
                'items.*.subtotal' => 'required|numeric|min:0'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'errors' => $validator->errors()
                ], 422);
            }

            foreach ($request->items as $detail) {

                $item = Item::find($detail['item_id']);

                if (!$item) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Item dengan ID '.$detail['item_id'].' tidak ditemukan'
                    ], 404);
                }

                if ($item->stock < $detail['quantity']) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Stok tidak cukup untuk item: '.$item->name
                    ], 400);
                }

                $item->stock -= $detail['quantity'];
                $item->save();
            }

            $rental = Rental::create([
                'user_id' => $request->user_id,
                'phone_number' => $request->phone_number,
                'rental_date' => $request->rental_date,
                'return_date' => $request->return_date,
                'total_price' => $request->total_price,
                'status' => $request->status,
            ]);

            foreach ($request->items as $detail) {
                RentalDetail::create([
                    'rental_id' => $rental->rental_id,
                    'item_id' => $detail['item_id'],
                    'quantity' => $detail['quantity'],
                    'subtotal' => $detail['subtotal'],
                ]);
            }

            $rental->load('rentalDetails.item');

            return response()->json([
                'success' => true,
                'message' => 'Rental created!',
                'data' => $rental
            ]);

        } catch (\Exception $e) {

            return response()->json([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:Pending,Dipinjam,Dibatalkan,Dikembalikan'
        ]);

        $rental = Rental::find($id);
        if (!$rental) {
            return response()->json(['message' => 'Rental not found'], 404);
        }

        // Flow rules
        if ($rental->status === "Pending") {
            if (!in_array($request->status, ["Dipinjam", "Dibatalkan"])) {
                return response()->json(['message' => 'Invalid status change'], 400);
            }
        }

        if ($rental->status === "Dipinjam") {
            if ($request->status !== "Dikembalikan") {
                return response()->json(['message' => 'Invalid status change'], 400);
            }
        }

        $rental->status = $request->status;
        $rental->save();

        return response()->json(['message' => 'Status updated', 'data' => $rental]);
    }

    private function updateOverdueStatus($rentals)
    {
        foreach ($rentals as $rental) {
            if ($rental->status === "Dipinjam" && now()->gt($rental->return_date)) {
                $rental->status = "Overdue";
                $rental->save();
            }
        }
    }

    public function show($id)
    {
        try {
            $rental = Rental::with(['user', 'rentalDetails.item'])->find($id);
            if (!$rental) {
                return response()->json([
                    'success' => false,
                    'message' => 'Rental not found'
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data' => $rental
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function update(Request $request, $id)
    {
        $rental = Rental::find($id);
        if (!$rental) {
            return response()->json(['success' => false, 'message' => 'Rental not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'phone_number' => 'sometimes|string|max:20',
            'rental_date' => 'sometimes|date',
            'return_date' => 'sometimes|date|after_or_equal:rental_date',
            'total_price' => 'sometimes|numeric|min:0',
            'status' => 'in:pending,approved,returned,cancelled'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $rental->update($validator->validated());

        return response()->json([
            'success' => true,
            'message' => 'Rental updated successfully!',
            'data' => $rental
        ]);
    }

    public function destroy($id)
    {
        $rental = Rental::find($id);
        if (!$rental) {
            return response()->json(['success' => false, 'message' => 'Rental not found'], 404);
        }

        $rental->delete();
        return response()->json(['success' => true, 'message' => 'Rental deleted successfully!']);
    }
}
