import React, { useContext } from "react";
import { BookContext } from "../../contexts/BookContext";

const Riwayat = () => {
  const { books, history } = useContext(BookContext);

  if (history.length === 0) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 py-6 min-h-screen max-w-5xl mx-auto">
        <p className="text-gray-500">Belum ada riwayat peminjaman.</p>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 min-h-screen max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Riwayat Peminjaman</h2>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full bg-white shadow-md rounded-xl overflow-hidden">
          <thead className="bg-blue-100 text-blue-800">
            <tr>
              <th className="py-3 px-4">Judul</th>
              <th className="py-3 px-4">Nama</th>
              <th className="py-3 px-4">NIM</th>
              <th className="py-3 px-4">Tanggal Pinjam</th>
              <th className="py-3 px-4">Tanggal Kembali</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {history.map((loan) => {
              const buku = books.find((b) => b.id === loan.book_id) || {};
              return (
                <tr key={loan.id} className="border-b hover:bg-blue-50 transition">
                  <td className="py-3 px-4">{buku.judul}</td>
                  <td className="py-3 px-4">{loan.borrower_name}</td>
                  <td className="py-3 px-4">{loan.borrower_nim}</td>
                  <td className="py-3 px-4">{loan.tanggal_pinjam}</td>
                  <td className="py-3 px-4">{loan.tanggal_kembali || "-"}</td>
                  <td className="py-3 px-4">
                    {loan.returned ? (
                      <span className="text-green-600 font-semibold">Dikembalikan</span>
                    ) : (
                      <span className="text-yellow-600 font-semibold">Dipinjam</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Riwayat;
