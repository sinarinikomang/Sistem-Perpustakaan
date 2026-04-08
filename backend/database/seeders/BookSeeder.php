<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema; // ← tambahin ini
use App\Models\Book;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        // Nonaktifkan foreign key constraint biar aman di-truncate
        Schema::disableForeignKeyConstraints();

        Book::truncate(); // hapus semua data lama
        Schema::enableForeignKeyConstraints();

        // Isi ulang data buku
        Book::insert([
            [
                'judul' => 'Laskar Pelangi',
                'penulis' => 'Andrea Hirata',
                'deskripsi' => 'Kisah inspiratif anak-anak Belitong dalam perjuangan menuntut ilmu.',
                'status' => 'tersedia',
                'borrowed_by' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'judul' => 'Negeri 5 Menara',
                'penulis' => 'Ahmad Fuadi',
                'deskripsi' => 'Cerita kehidupan santri di pondok Madani dengan mimpi besar mereka.',
                'status' => 'tersedia',
                'borrowed_by' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'judul' => 'Bumi Manusia',
                'penulis' => 'Pramoedya Ananta Toer',
                'deskripsi' => 'Perjalanan cinta dan perjuangan Minke melawan penjajahan.',
                'status' => 'tersedia',
                'borrowed_by' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
