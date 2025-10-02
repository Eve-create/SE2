<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ProductList;

class ProductListController extends Controller
{
    public function index(Request $request) {
        $query = $request->input('search');

        $products = ProductList::when($query, function ($q) use ($query) {
            $q->where('name', 'like', "%{$query}%")
            ->orWhere('category', 'like', "%{$query}%")
            ->orWhere('description', 'like', "%{$query}%");
        })->get();

        return response()->json($products);
    }
}
