<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function categories()
    {
        return Category::all();
    }

    public function index(Request $request)
    {
        return Product::with('category')
            ->when($request->category, function ($query, $slug) {
                $query->whereHas('category', fn ($c) => $c->where('slug', $slug));
            })
            ->latest()
            ->get();
    }

    public function show(Product $product)
    {
        return $product->load('category');
    }
}