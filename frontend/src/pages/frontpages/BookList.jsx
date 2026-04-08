import React, { useContext, useState } from "react";
import { BookContext } from "../../contexts/BookContext";
import { useNavigate } from "react-router-dom";

const BookList = () => {
  const { books } = useContext(BookContext);
  const navigate = useNavigate();

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Filter buku berdasarkan search
  const filteredBooks = books.filter(
    (b) =>
      b.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.penulis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination untuk filteredBooks
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);

  // Reset halaman saat search berubah
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 min-h-screen max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-blue-700 mb-4">Daftar Buku</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Cari buku..."
        value={searchTerm}
        onChange={handleSearchChange}
        className="border p-2 rounded w-full mb-6"
      />

      {/* Grid Buku */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {currentBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white border border-blue-200 rounded-xl shadow-md hover:shadow-lg transition p-7 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-lg font-semibold text-gray-800">{book.judul}</h2>
              <p className="text-sm text-gray-500">Penulis: {book.penulis}</p>
              <p
                className={`text-sm mt-1 ${
                  book.status === "tersedia"
                    ? "text-green-600"
                    : "text-red-500 font-medium"
                }`}
              >
                Status: {book.status}
              </p>
            </div>
            <button
              onClick={() => navigate(`/detail/${book.id}`)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 mt-4"
            >
              Lihat Detail
            </button>
          </div>
        ))}

        {currentBooks.length === 0 && (
          <p className="col-span-full text-center text-gray-500 mt-4">Buku tidak ditemukan.</p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6 flex-wrap">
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

export default BookList;
