import React, { useContext } from "react";
import { BookContext } from "../../contexts/BookContext";

const Dashboard = () => {
  const { books, loans, history } = useContext(BookContext);

  const totalBooks = books.length;
  const totalLoans = loans.filter((l) => !l.returned).length;
  const totalHistory = history.length;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
        Dashboard Admin
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
        <div className="bg-blue-100 p-6 rounded-lg shadow hover:scale-105 transition-transform text-center">
            <h3 className="text-lg font-semibold mb-2">Total Buku</h3>
            <p className="text-3xl font-bold text-blue-700">{totalBooks}</p>
        </div>
        <div className="bg-yellow-100 p-6 rounded-lg shadow hover:scale-105 transition-transform text-center">
            <h3 className="text-lg font-semibold mb-2">Sedang Dipinjam</h3>
            <p className="text-3xl font-bold text-yellow-700">{totalLoans}</p>
        </div>
        <div className="bg-green-100 p-6 rounded-lg shadow hover:scale-105 transition-transform text-center">
            <h3 className="text-lg font-semibold mb-2">Riwayat Peminjaman</h3>
            <p className="text-3xl font-bold text-green-700">{totalHistory}</p>
        </div>
        </div>

    </div>
  );
};

export default Dashboard;
