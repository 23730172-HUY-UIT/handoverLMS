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
      {/* <div className="flex gap-4 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded font-semibold ${activeTab === tab.key ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800'}`}
          >
            {tab.label}
          </button>
        ))}
      </div> */}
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
