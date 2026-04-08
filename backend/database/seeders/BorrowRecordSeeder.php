<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\BorrowRecord;

class BorrowRecordSeeder extends Seeder
{
    public function run(): void
    {
        BorrowRecord::truncate();

        BorrowRecord::create([
            'book_id' => 1,
            'borrower_name' => 'I Wayan Sudira', // ubah dari nama_peminjam ke borrower_name
            'borrower_nim' => '1099123456',
            'tanggal_pinjam' => '2025-11-01',
            'tanggal_kembali' => '2025-11-05',
            'returned' => true, // kolomnya boolean, jadi ganti dari 'status'
        ]);
    }
}
