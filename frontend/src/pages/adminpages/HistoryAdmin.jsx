import React, { useEffect, useState } from "react";

const HistoryAdmin = () => {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState(""); // Untuk search
  const [currentPage, setCurrentPage] = useState(1); // Pagination
  const itemsPerPage = 6;

  // Fetch data pinjaman
  useEffect(() => {
    fetch("http://localhost:8000/api/history")
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch((err) => console.error(err));
  }, []);

  // Clear riwayat (opsional)
  const clearHistory = () => {
    setHistory([]);
  };

  // Filter berdasarkan search
  const filteredHistory = history.filter((h) =>
    h.borrower_name.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentHistory = filteredHistory.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 min-h-screen max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Riwayat Peminjaman Buku</h2>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Cari nama peminjam..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full sm:w-1/2"
        />
      </div>

      {currentHistory.length === 0 ? (
        <p className="text-gray-600">Belum ada riwayat peminjaman.</p>
      ) : (
        <div className="overflow-x-auto border rounded-lg">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-blue-100">
                <th className="border p-2">Nama Peminjam</th>
                <th className="border p-2">NIM</th>
                <th className="border p-2">Judul Buku</th>
                <th className="border p-2">Tanggal Pinjam</th>
                <th className="border p-2">Tanggal Kembali</th>
                <th className="border p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {currentHistory.map((h) => (
                <tr key={h.id} className="text-center">
                  <td className="border p-2">{h.borrower_name}</td>
                  <td className="border p-2">{h.borrower_nim}</td>
                  <td className="border p-2">{h.book_title}</td>
                  <td className="border p-2">{h.tanggal_pinjam}</td>
                  <td className="border p-2">
                    {h.tanggal_kembali || "Belum dikembalikan"}
                  </td>
                  <td className="border p-2">
                    {h.returned ? "Dikembalikan" : "Dipinjam"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-4 flex-wrap">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={currentPage === 1}
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === idx + 1 ? "bg-blue-800 text-white" : "bg-blue-200"
              }`}
            >
              {idx + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default HistoryAdmin;
