import { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BookContext } from "../../contexts/BookContext";

const DetailBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, borrowBook } = useContext(BookContext);
  const book = books.find((b) => b.id === parseInt(id));

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    borrowerName: "",
    borrowerNim: "",
    tanggal_pinjam: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await borrowBook(book.id, form.borrowerName, form.borrowerNim, form.tanggal_pinjam);
    setForm({ borrowerName: "", borrowerNim: "", tanggal_pinjam: "" });
    navigate("/pinjaman");
  };

  if (!book) return <p>Buku tidak ditemukan.</p>;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 min-h-screen flex justify-center">
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-blue-700 mb-2">{book.judul}</h2>
        <p className="text-gray-700 mb-1">Penulis: {book.penulis}</p>
        <p className="mb-4 text-gray-600">{book.deskripsi}</p>

        {book.status === "tersedia" ? (
          !showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800 w-full"
            >
              Pinjam Buku
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 mt-4">
              <input
                type="text"
                placeholder="Nama Peminjam"
                className="border p-2 w-full rounded"
                value={form.borrowerName}
                onChange={(e) => setForm({ ...form, borrowerName: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="NIM"
                className="border p-2 w-full rounded"
                value={form.borrowerNim}
                onChange={(e) => setForm({ ...form, borrowerNim: e.target.value })}
                required
              />
              <label className="block font-medium">Tanggal Pinjam:</label>
              <input
                type="date"
                className="border p-2 w-full rounded"
                value={form.tanggal_pinjam}
                onChange={(e) => setForm({ ...form, tanggal_pinjam: e.target.value })}
                required
              />
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-800 w-full"
              >
                Simpan Pinjaman
              </button>
            </form>
          )
        ) : (
          <p className="text-red-600 font-semibold mt-2">Buku sedang dipinjam.</p>
        )}
      </div>
    </div>
  );
};

export default DetailBook;
