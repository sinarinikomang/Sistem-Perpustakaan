import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { BookProvider } from "./contexts/BookContext";
import Navbar from "./components/Navbar";
import AdminNavbar from "./components/AdminNavbar";

// === Front Pages ===
import BookList from "./pages/frontpages/BookList";
import DetailBook from "./pages/frontpages/DetailBook";
import MyLoans from "./pages/frontpages/MyLoans";
import Riwayat from "./pages/frontpages/Riwayat";

// === Admin Pages ===
import Dashboard from "./pages/adminpages/Dashboard";
import BookManagement from "./pages/adminpages/BookManagement";
import HistoryAdmin from "./pages/adminpages/HistoryAdmin";

// Layout khusus FrontPage agar Navbar selalu muncul
const FrontLayout = ({ children }) => (
  <>
    <Navbar />
    <div className="pt-4">{children}</div>
  </>
);

// Layout khusus Admin agar AdminNavbar selalu muncul
const AdminLayout = ({ children }) => (
  <>
    <AdminNavbar />
    <div className="pt-4">{children}</div>
  </>
);

function App() {
  return (
    <BookProvider>
      <Router>
        <Routes>
          {/* ==== FRONT PAGES ==== */}
          <Route
            path="/"
            element={
              <FrontLayout>
                <BookList />
              </FrontLayout>
            }
          />
          <Route
            path="/detail/:id"
            element={
              <FrontLayout>
                <DetailBook />
              </FrontLayout>
            }
          />
          <Route
            path="/pinjaman"
            element={
              <FrontLayout>
                <MyLoans />
              </FrontLayout>
            }
          />
          <Route
            path="/riwayat"
            element={
              <FrontLayout>
                <Riwayat />
              </FrontLayout>
            }
          />

          {/* ==== ADMIN PAGES ==== */}
          <Route
            path="/admin"
            element={
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/book-management"
            element={
              <AdminLayout>
                <BookManagement />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/history"
            element={
              <AdminLayout>
                <HistoryAdmin />
              </AdminLayout>
            }
          />
        </Routes>
      </Router>
    </BookProvider>
  );
}

export default App;
