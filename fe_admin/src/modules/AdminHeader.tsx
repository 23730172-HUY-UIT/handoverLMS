import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserProfile from "./UserProfile";
import { logout } from "../../adminApi/userApi";

const adminNav = [
  { label: "Khóa học", path: "/admin/courses" },
  { label: "Tin tức", path: "/admin/news" },
  { label: "Người dùng", path: "/admin/users" },
  { label: "Quản lý hệ thống", path: "/admin/dashboard" },
];

const AdminHeader: React.FC = () => {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const handleLogout = () => {
    logout();
    navigate("/login");
    window.location.href = "/login";
  };

  return (
    <header className="py-4 px-8 bg-gray-900 text-white flex items-center justify-between">
      <h1
        className="text-3xl font-bold cursor-pointer"
        onClick={() => navigate(`admin/dashboard`)}
      >
        Admin LMS
      </h1>
      <nav className="flex gap-8 items-center">
        {adminNav.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="text-lg font-semibold hover:text-green-400 transition-colors"
          >
            {item.label}
          </button>
        ))}
        <div className=" relative">
          <button
            className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-xl focus:outline-none"
            onClick={() => setShowProfile((v) => !v)}
            title="Thông tin tài khoản"
          >
            <span role="img" aria-label="profile">
              👤
            </span>
          </button>
          {showProfile && (
            <div
              className="absolute top-full right-0 mt-2 z-20"
              onClick={() => setShowProfile((v) => !v)}
            >
              <UserProfile
                user={(() => {
                  const userStr = localStorage.getItem("user");
                  if (!userStr) return { email: "", name: "", role: "" };
                  try {
                    return JSON.parse(userStr);
                  } catch {
                    return { email: "", name: "", role: "" };
                  }
                })()}
                onLogout={handleLogout}
                onNavigate={(page) => {
                  if (page === "admin-courses") {
                    window.location.href = "http://localhost:5175";
                  } else if (page === "profile") {
                    navigate("/admin/profile");
                  } else {
                    navigate("/");
                  }
                }}
              />
              <button
                className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-3xl"
                onClick={() => setShowProfile((v) => !v)}
                title="Đóng"
              >
                ×
              </button>
              //{" "}
            </div>
            // </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default AdminHeader;
