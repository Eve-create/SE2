<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Donation extends Model
{
    use HasFactory;

    protected $table = 'donation'; // Explicit table name
    protected $fillable = [
        'first_name',
        'last_name',
        'amount',
        'payment_method',
        'number',
    ];
    public $timestamps = true; // optional, since you have a `date` field
    const CREATED_AT = 'date';
    const UPDATED_AT = null;
}
