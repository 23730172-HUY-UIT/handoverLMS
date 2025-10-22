import { useEffect, useState } from "react";
import { fetchAllUsers, updateUserByAdmin } from "../adminApi/userApi";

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
const pageSizeOptions = [30, 50, 100];

export function useUserManager() {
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


  const mappedUserData = (data: any) => data.map((item) => ({ ...item, id: item.user_id }));

  useEffect(() => {
    fetchAllUsers().then((data) => {
      setUsers(mappedUserData(data));
    });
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

  return {
    users,
    filteredUsers,
    pagedUsers,
    roleOptions,
    pageSizeOptions,
    filterRole,
    setFilterRole,
    filterKeyword,
    setFilterKeyword,
    selected,
    setSelected,
    form,
    setForm,
    showModal,
    setShowModal,
    loading,
    error,
    success,
    activeTab,
    setActiveTab,
    pageSize,
    setPageSize,
    page,
    setPage,
    totalPages,
    handleEdit,
    handleSubmit,
    emptyUser,
  };
}
