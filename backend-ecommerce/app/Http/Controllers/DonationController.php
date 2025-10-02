<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Donation;

class DonationController extends Controller
{
    public function index() {
        $donations = Donation::all();
        return response()->json($donations);
    }

    public function store(Request $request) {
        $donation = Donation::create($request->all());
        return response()->json($donation, 201);
    }
}
