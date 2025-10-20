import React, { useEffect, useState } from "react";
import { fetchAllUsers, updateUserByAdmin } from "../../adminApi/userApi";
import UserTable from "./UserTable";

const roleOptions = ["admin", "teacher", "learner", "user"];
const emptyUser = {
  id: "",
  username: "",
  name: "",
  email: "",
  role: "",
  level: "",
  title: "",
};
const tabOptions = [
  { key: "users", label: "Học viên" },
  { key: "feedback", label: "Phản hồi" },
  { key: "issues", label: "Khiếu nại/Góp ý" },
];
const pageSizeOptions = [30, 50, 100];

export default function UserManager() {
  const [users, setUsers] = useState<any[]>([]);
  const [filterRole, setFilterRole] = useState("");
  const [filterKeyword, setFilterKeyword] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [form, setForm] = useState<any>(emptyUser);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("users");
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchAllUsers().then(setUsers);
  }, []);

  // Filtered users
  const filteredUsers = users.filter((u) => {
    if (filterRole && u.role !== filterRole) return false;
    if (
      filterKeyword &&
      !`${u.username} ${u.name} ${u.email}`
        .toLowerCase()
        .includes(filterKeyword.toLowerCase())
    )
      return false;
    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const pagedUsers = filteredUsers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const handleEdit = (user: any) => {
    setSelected(user);
    setForm({ ...user });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await updateUserByAdmin(form.id, {
        role: form.role,
        level: form.level,
        title: form.title,
      });
      setSuccess("Cập nhật thành công!");
      setShowModal(false);
      setSelected(null);
      setForm(emptyUser);
      setUsers(await fetchAllUsers());
    } catch {
      setError("Lỗi khi cập nhật user");
    } finally {
      setLoading(false);
    }
  };

  // Modern tab navigation
  return (
    <div>
      <div className="mb-6">
        <div className="flex gap-2 border-b">
          {tabOptions.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 font-bold text-lg rounded-t transition-all duration-200 border-b-2 ${
                activeTab === tab.key
                  ? "bg-gradient-to-r from-green-600 to-lime-400 text-white border-green-600"
                  : "bg-gray-100 text-gray-600 border-transparent hover:bg-lime-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {activeTab === "users" && (
        // User management tab
        <div>
          <div className="flex flex-wrap gap-4 mb-6 items-center">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="border rounded px-3 py-2 min-w-[160px]"
            >
              <option value="">Tất cả vai trò</option>
              {roleOptions.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, email, username..."
              value={filterKeyword}
              onChange={(e) => setFilterKeyword(e.target.value)}
              className="border rounded px-3 py-2 flex-1 min-w-[220px]"
            />
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-600">Hiển thị</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="border rounded px-2 py-1"
              >
                {pageSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <span className="font-semibold text-gray-600">user/lần</span>
            </div>
          </div>
          <UserTable users={pagedUsers} onEdit={handleEdit} />
          <div className="flex justify-between items-center mt-4">
            <span className="text-gray-500">
              Tổng: {filteredUsers.length} user
            </span>
            <div className="flex gap-2">
              <button
                className="px-3 py-1 rounded bg-gray-200 text-gray-700 font-semibold disabled:opacity-50"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                Trước
              </button>
              <span className="px-2">
                Trang {page} / {totalPages || 1}
              </span>
              <button
                className="px-3 py-1 rounded bg-gray-200 text-gray-700 font-semibold disabled:opacity-50"
                disabled={page === totalPages || totalPages === 0}
                onClick={() => setPage(page + 1)}
              >
                Sau
              </button>
            </div>
          </div>
        </div>
      )}
      {activeTab === "feedback" && (
        <div className="p-8 text-center text-gray-500 text-xl">
          Danh sách phản hồi, trạng thái xử lý...
        </div>
      )}
      {activeTab === "issues" && (
        <div className="p-8 text-center text-gray-500 text-xl">
          Danh sách khiếu nại/góp ý, trạng thái xử lý...
        </div>
      )}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-xl relative animate-fadeIn">
            <button
              className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500"
              onClick={() => {
                setShowModal(false);
                setSelected(null);
                setForm(emptyUser);
              }}
            >
              &times;
            </button>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-semibold">Tên</label>
                <input
                  name="name"
                  value={form.name}
                  disabled
                  className="w-full border rounded p-2 bg-gray-100"
                />
              </div>
              <div>
                <label className="block font-semibold">Username</label>
                <input
                  name="username"
                  value={form.username}
                  disabled
                  className="w-full border rounded p-2 bg-gray-100"
                />
              </div>
              <div>
                <label className="block font-semibold">Email</label>
                <input
                  name="email"
                  value={form.email}
                  disabled
                  className="w-full border rounded p-2 bg-gray-100"
                />
              </div>
              <div>
                <label className="block font-semibold">Vai trò</label>
                <select
                  name="role"
                  value={form.role}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, role: e.target.value }))
                  }
                  className="w-full border rounded p-2"
                >
                  {roleOptions.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold">Level</label>
                <input
                  name="level"
                  value={form.level || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, level: e.target.value }))
                  }
                  className="w-full border rounded p-2"
                />
              </div>
              <div>
                <label className="block font-semibold">Title</label>
                <input
                  name="title"
                  value={form.title || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  className="w-full border rounded p-2"
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-green-600 to-lime-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition text-lg"
              >
                Xác nhận
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
