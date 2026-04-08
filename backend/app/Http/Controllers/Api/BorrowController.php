<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Book;
use App\Models\BorrowRecord;

class BorrowController extends Controller
{
    // Pinjam buku
    public function borrow(Request $request)
    {
        $request->validate([
            'book_id' => 'required|exists:books,id',
            'borrower_name' => 'required|string',
            'borrower_nim' => 'required|string',
            'tanggal_pinjam' => 'required|date',
        ]);

        $book = Book::find($request->book_id);

        if ($book->status === 'dipinjam') {
            return response()->json(['message' => 'Buku sedang dipinjam orang lain'], 400);
        }

        // Update status buku
        $book->update([
            'status' => 'dipinjam',
        ]);

        // Simpan catatan peminjaman
        $record = BorrowRecord::create([
            'book_id' => $book->id,
            'borrower_name' => $request->borrower_name,
            'borrower_nim' => $request->borrower_nim,
            'tanggal_pinjam' => $request->tanggal_pinjam,
            'returned' => false,
        ]);

        return response()->json([
            'message' => 'Buku berhasil dipinjam',
            'data' => $record
        ]);
    }

    // Kembalikan buku
    public function returnBook(Request $request)
    {
        $request->validate([
            'book_id' => 'required|exists:books,id',
            'tanggal_kembali' => 'required|date',
        ]);

        $record = BorrowRecord::where('book_id', $request->book_id)
            ->where('returned', false)
            ->latest()
            ->first();

        if (!$record) {
            return response()->json(['message' => 'Data peminjaman tidak ditemukan'], 404);
        }

        $record->update([
            'tanggal_kembali' => $request->tanggal_kembali,
            'returned' => true,
        ]);

        $record->book->update([
            'status' => 'tersedia',
        ]);

        return response()->json([
            'message' => 'Buku berhasil dikembalikan',
            'data' => $record
        ]);
    }

    // Riwayat semua peminjaman
    public function history()
    {
        $records = BorrowRecord::with('book')->orderByDesc('id')->get();

        return response()->json(
            $records->map(function ($r) {
                return [
                    'id' => $r->id,
                    'book_id' => $r->book_id,
                    'book_title' => $r->book->judul,
                    'borrower_name' => $r->borrower_name,
                    'borrower_nim' => $r->borrower_nim,
                    'tanggal_pinjam' => $r->tanggal_pinjam,
                    'tanggal_kembali' => $r->tanggal_kembali,
                    'returned' => $r->returned,
                ];
            })
        );
    }

    // Pinjaman aktif untuk MyLoans
    public function activeLoans()
    {
        $records = BorrowRecord::where('returned', false)->with('book')->get();

        return response()->json(
            $records->map(function ($r) {
                return [
                    'id' => $r->id,
                    'book_id' => $r->book_id,
                    'book_title' => $r->book->judul,
                    'borrower_name' => $r->borrower_name,
                    'borrower_nim' => $r->borrower_nim,
                    'tanggal_pinjam' => $r->tanggal_pinjam,
                    'returned' => $r->returned,
                ];
            })
        );
    }
}
