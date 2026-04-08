import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Sistem Peminjaman Buku</h1>
      <div className="flex gap-4">
        <Link to="/" className="hover:underline">Daftar Buku</Link>
        <Link to="/pinjaman" className="hover:underline">Pinjaman Saya</Link>
        <Link to="/riwayat" className="hover:underline">Riwayat</Link>
      </div>
    </nav>
  );
};

export default Navbar;
