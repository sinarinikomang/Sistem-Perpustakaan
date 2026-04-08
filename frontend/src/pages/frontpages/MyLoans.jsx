import React, { useContext, useState } from "react";
import { BookContext } from "../../contexts/BookContext";

const MyLoans = () => {
  const { loans, returnBook } = useContext(BookContext);
  const [showFormId, setShowFormId] = useState(null);
  const [tanggalKembali, setTanggalKembali] = useState("");

  const activeLoans = loans.filter(l => !l.returned);

  const handleSubmit = (bookId) => {
    if (!tanggalKembali) return;
    returnBook(bookId, tanggalKembali);
    setShowFormId(null);
    setTanggalKembali("");
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 min-h-screen max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Peminjaman Saya</h2>

      {activeLoans.length === 0 ? (
        <p className="text-gray-500">Belum ada peminjaman aktif.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {activeLoans.map((loan) => (
            <div
              key={loan.id}
              className="bg-white border border-blue-200 rounded-xl shadow-sm hover:shadow-md transition p-6 flex flex-col justify-between w-full"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{loan.book_title}</h3>
                <p className="text-sm text-gray-500 mt-1">Nama: {loan.borrower_name}</p>
                <p className="text-sm text-gray-500 mt-1">NIM: {loan.borrower_nim}</p>
                <p className="text-sm text-gray-500 mt-1">Tanggal Pinjam: {loan.tanggal_pinjam}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Tanggal Kembali: {loan.tanggal_kembali || "-"}
                </p>
              </div>

              <div className="mt-4 w-full">
                {showFormId === loan.book_id ? (
                  <div className="flex flex-col gap-2 w-full">
                    <input
                      type="date"
                      value={tanggalKembali}
                      onChange={(e) => setTanggalKembali(e.target.value)}
                      className="border p-2 rounded w-full"
                    />
                    <button
                      onClick={() => handleSubmit(loan.book_id)}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-800 w-full"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => setShowFormId(null)}
                      className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-600 w-full"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowFormId(loan.book_id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full shadow"
                  >
                    Kembalikan
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyLoans;
