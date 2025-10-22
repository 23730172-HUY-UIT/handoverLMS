import React, { useState } from "react";
import UserManager from "../modules/UserManager";

const tabs = [
  { key: "users", label: "Học viên" },
  { key: "feedback", label: "Phản hồi" },
  { key: "issues", label: "Khiếu nại/Góp ý" },
];

const AdminUsersPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("users");
  return (
    <div className="p-8">
      <div className="bg-white rounded shadow p-4">
        <h1 className="text-2xl font-bold mb-4">
          Quản lý người dùng & học viên
        </h1>
        {activeTab === "users" && <UserManager />}
        {activeTab === "feedback" && (
          <div>Danh sách phản hồi, trạng thái xử lý...</div>
        )}
        {activeTab === "issues" && (
          <div>Danh sách khiếu nại/góp ý, trạng thái xử lý...</div>
        )}
      </div>
    </div>
  );
};

export default AdminUsersPage;
