<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    public function index()
    {
        $users = User::all();

        if ($users->isNotEmpty()) {
            return response()->json([
                "success" => true,
                "message" => "Get All Resource",
                "data" => $users
            ], 200);
        }

        return response()->json([
            "success" => false,
            "message" => "Resource Data Not Found"
        ], 404);
    }

    public function store(Request $request)
    {
        # 1. validator
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:100',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|max:255',
            'role' => 'required|string|in:admin,customer',
        ]);

        # 2. check validator error
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()
            ], 422);
        }

        # 3. insert data
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
            'role' => $request->role,
        ]);

        # 4. response
        return response()->json([
            'status' => true,
            'message' => 'Resource Added Succesfully!',
            'data' => $user
        ], 201);
    }

    public function show(string $id)
    {
        $user = User::find($id);

        return $user
        ?
            response()->json([
                'status' => true,
                'message' => 'Get Detail Resource',
                'data' => $user
            ], 200)
        :
            response()->json([
                'status' => false,
                'message' => 'Resource Not Found!'
            ], 404)
        ;
    }

    public function update(string $id, Request $request)
    {
        # 1. mencari data
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'Resource Not Found!'
            ], 404);
        }

        # 2. validator
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:100',
            'email' => 'required|email|unique:users,email,' . $id,
            'password' => 'nullable|string|min:8',
            'role' => 'required|string|in:admin,customer',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        # 3. siapkan data yang ingin diupdate
        $data = $request->only(['name', 'email', 'role']);

        # 4. handle password jika diisi
        if ($request->filled('password')) {
            $data['password'] = bcrypt($request->password);
        }

        # 5. update data baru ke database
        $user->update($data);

        return response()->json([
            'status' => true,
            'message' => 'Resource Updated Successfully!',
            'data' => $user
        ], 200);
    }

    public function destroy(string $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'Resource Not Found!'
            ], 404);
        }

        $user->delete();

        return response()->json([
            'status' => true,
            'message' => 'Delete Resource Successfully'
        ]);
    }
}
