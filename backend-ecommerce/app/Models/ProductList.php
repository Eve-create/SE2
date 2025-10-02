<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductList extends Model
{
    use HasFactory;

    protected $table = 'productlist'; // use your custom table name

    protected $fillable = ['category', 'name', 'description', 'price', 'image', 'stock'];
}
