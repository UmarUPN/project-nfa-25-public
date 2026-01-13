<?php

namespace App\Http\Controllers;

use App\Models\Item;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ItemController extends Controller
{
    // GET all items
    public function index()
    {
        $items = Item::with('category')->get()->map(function ($item) {
            return $item->append('image_full_url');
        });

        return response()->json([
            'success' => true,
            'message' => 'List of items',
            'data' => $items,
        ], 200);
    }


    // POST create item
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'category_id' => 'required|exists:categories,category_id',
            'item_name' => 'required|string|max:100',
            'description' => 'nullable|string',
            'rental_price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'condition_status' => 'required|in:baru,baik,rusak',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $imagePath = null;

        if ($request->hasFile('image')) {
            // Simpan hanya relative path
            $imagePath = $request->file('image')->store('items', 'public');
        }

        $item = Item::create([
            'category_id' => $request->category_id,
            'item_name' => $request->item_name,
            'description' => $request->description,
            'rental_price' => $request->rental_price,
            'stock' => $request->stock,
            'condition_status' => $request->condition_status,
            'image_url' => $imagePath, // ❗ TIDAK pakai asset()
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Item created successfully!',
            'data' => $item->append('image_full_url'),
        ], 201);

    }

    // GET single item
   public function show($id)
    {
        $item = Item::with('category')->find($id);

        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Item not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Item details',
            'data' => $item->append('image_full_url'),
        ], 200);
    }


    // PUT update item
    public function update(Request $request, $id)
    {
        $item = Item::find($id);

        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Item not found',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'category_id' => 'required|exists:categories,category_id',
            'item_name' => 'required|string|max:100',
            'description' => 'nullable|string',
            'rental_price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'condition_status' => 'required|in:baru,baik,rusak',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Jika ada upload image baru
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('items', 'public');
            $item->image_url = $imagePath; // ❗ Simpan relative path saja
        }

        // Update field lain
        $item->update($request->except(['image_url']));

        return response()->json([
            'success' => true,
            'message' => 'Item updated successfully!',
            'data' => $item,
        ], 200);
    }

    // DELETE item
    public function destroy($id)
    {
        $item = Item::find($id);

        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Item not found',
            ], 404);
        }

        $item->delete();

        return response()->json([
            'success' => true,
            'message' => 'Item deleted successfully!',
        ], 200);
    }
}
