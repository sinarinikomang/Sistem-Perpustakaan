import React, { createContext, useState, useEffect } from "react";
import api from "../utils/apiClient";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error("Gagal ambil buku:", err);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await api.get("/history");
      const mapped = res.data.map(r => ({
        id: r.id,
        book_id: r.book_id,
        book_title: r.book_title,
        borrower_name: r.borrower_name,
        borrower_nim: r.borrower_nim,
        tanggal_pinjam: r.tanggal_pinjam,
        tanggal_kembali: r.tanggal_kembali,
        returned: r.returned,
      }));
      setHistory(mapped);
      setLoans(mapped.filter(r => !r.returned));
    } catch (err) {
      console.error("Gagal ambil history:", err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchBooks();
      await fetchHistory();
      setLoading(false);
    };
    loadData();
  }, []);

  const borrowBook = async (bookId, borrowerName, borrowerNim, tanggal_pinjam) => {
    try {
      await api.post("/borrow", { book_id: bookId, borrower_name: borrowerName, borrower_nim: borrowerNim, tanggal_pinjam });
      await fetchBooks();
      await fetchHistory();
    } catch (err) {
      console.error("Gagal pinjam buku:", err);
    }
  };

  const returnBook = async (bookId, tanggal_kembali) => {
    try {
      await api.post("/return", { book_id: bookId, tanggal_kembali });
      await fetchBooks();
      await fetchHistory();
    } catch (err) {
      console.error("Gagal kembalikan buku:", err);
    }
  };

  const addBook = async (newBook) => {
    try {
      await api.post("/books", newBook);
      await fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteBook = async (id) => {
    try {
      await api.delete(`/books/${id}`);
      await fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <BookContext.Provider value={{
      books,
      loans,
      history,
      loading,
      borrowBook,
      returnBook,
      addBook,
      deleteBook
    }}>
      {children}
    </BookContext.Provider>
  );
};
