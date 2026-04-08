import React from "react";
import { Link } from "react-router-dom";

const AdminNavbar = () => {
  return (
    <nav className="bg-blue-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold">Admin Peminjaman Buku</h1>
      <div className="space-x-4">
        <Link to="/admin" className="hover:text-gray-300">Dashboard</Link>
        <Link to="/admin/book-management" className="hover:text-gray-300">Kelola Buku</Link>
        <Link to="/admin/history" className="hover:text-gray-300">Riwayat</Link>
      </div>
    </nav>
  );
};

export default AdminNavbar;
