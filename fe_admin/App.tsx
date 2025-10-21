import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { Footer } from "./src/modules/Footer";
import AdminCoursesPage from "./src/pages/AdminCoursesPage";
import LoginPage from "./src/pages/LoginPage";
// import RegisterPage from './pages/RegisterPage';
import AdminHeader from "./src/modules/AdminHeader";
import AdminNewsPage from "./src/pages/AdminNewsPage";
import AdminUsersPage from "./src/pages/AdminUsersPage";
import AdminDashboardPage from "./src/pages/AdminDashboardPage";
import Test from "./src/pages/sourceTest";

export default function App() {
  const [user, setUser] = useState<{
    email: string;
    name?: string;
    role?: string;
  } | null>(null);
  const navigate = useNavigate();

  // Đọc user từ localStorage khi load lại trang
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {}
    }
  }, []);

  const handleLoginSuccess = (userObj: any) => {
    setUser(userObj);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {user && user.role === "admin" && <AdminHeader />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/admin/dashboard" />} />
          <Route path="/test" element={<Test />} />
          {!user ? (
            <>
              <Route
                path="/login"
                element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
              />
              {/* <Route path="/register" element={<RegisterPage />} /> */}
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          ) : (
            <>
              <Route
                path="/admin/courses"
                element={
                  user && user.role === "admin" ? (
                    <AdminCoursesPage />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
              <Route
                path="/admin/news"
                element={
                  user && user.role === "admin" ? (
                    <AdminNewsPage />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
              <Route
                path="/admin/users"
                element={
                  user && user.role === "admin" ? (
                    <AdminUsersPage />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
              <Route
                path="/admin/dashboard"
                element={
                  user && user.role === "admin" ? (
                    <AdminDashboardPage />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
              <Route
                path="/admin"
                element={
                  user && user.role === "admin" ? (
                    <AdminDashboardPage />
                  ) : (
                    <Navigate to="/admin/dashboard" />
                  )
                }
              />
            </>
          )}
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
