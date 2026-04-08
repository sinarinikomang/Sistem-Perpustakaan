<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BorrowRecord extends Model
{
    use HasFactory;

    protected $fillable = [
        'book_id', 'borrower_name', 'borrower_nim',
        'tanggal_pinjam', 'tanggal_kembali', 'returned'
    ];

    public function book()
    {
        return $this->belongsTo(Book::class);
    }
}
