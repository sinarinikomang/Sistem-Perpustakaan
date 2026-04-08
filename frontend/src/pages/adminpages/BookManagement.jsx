import React, { useContext, useState } from "react";
import { BookContext } from "../../contexts/BookContext";

const BookManagement = () => {
  const { books, loading, addBook, deleteBook } = useContext(BookContext);

  const [newBook, setNewBook] = useState({
    judul: "",
    penulis: "",
    deskripsi: "",
  });

 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBooks = books.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(books.length / itemsPerPage);

  const handleAddBook = async () => {
    if (!newBook.judul || !newBook.penulis) {
      return alert("Lengkapi semua data buku!");
    }

    await addBook({
      ...newBook,
      status: "tersedia",
      borrowed_by: null,
    });

    setNewBook({ judul: "", penulis: "", deskripsi: "" });
  };

  const handleDeleteBook = async (id) => {
    const confirmDelete = window.confirm("Yakin ingin menghapus buku ini?");
    if (!confirmDelete) return;

    await deleteBook(id);
  };

  if (loading) return <p className="p-6">Loading buku...</p>;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 min-h-screen max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center md:text-left">Kelola Buku</h2>

      {/* Form Tambah Buku */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Tambah Buku Baru</h3>
        <div className="flex gap-2 flex-wrap mb-4">
          <input
            type="text"
            placeholder="Judul Buku"
            className="border p-2 rounded w-60"
            value={newBook.judul}
            onChange={(e) => setNewBook({ ...newBook, judul: e.target.value })}
          />
          <input
            type="text"
            placeholder="Penulis"
            className="border p-2 rounded w-60"
            value={newBook.penulis}
            onChange={(e) => setNewBook({ ...newBook, penulis: e.target.value })}
          />
          <input
            type="text"
            placeholder="Deskripsi"
            className="border p-2 rounded w-80"
            value={newBook.deskripsi}
            onChange={(e) => setNewBook({ ...newBook, deskripsi: e.target.value })}
          />
          <button
            onClick={handleAddBook}
            className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-800"
          >
            Tambah Buku
          </button>
        </div>
      </div>

      {/* Tabel Buku */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Judul</th>
              <th className="border p-2">Penulis</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {currentBooks.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-4">
                  Belum ada buku
                </td>
              </tr>
            )}
            {currentBooks.map((b, index) => (
              <tr key={b.id} className="text-center">
                <td className="border p-2">{indexOfFirstItem + index + 1}</td>
                <td className="border p-2">{b.judul}</td>
                <td className="border p-2">{b.penulis}</td>
                <td
                  className={`border p-2 font-semibold ${
                    b.status === "tersedia" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {b.status}
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => handleDeleteBook(b.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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

export default BookManagement;
