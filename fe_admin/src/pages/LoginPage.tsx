import React, { useState } from "react";
import { login } from "../../adminApi/userApi";
import { useNavigate } from "react-router-dom";

export default function LoginPage({
  onLoginSuccess,
}: {
  onLoginSuccess?: (user: any) => void;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const user = await login({ username, password });
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      if (onLoginSuccess) onLoginSuccess(user);
      navigate(`/admin/dashboard`);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Đăng nhập thất bại");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Đăng nhập</h2>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <input
          type="text"
          placeholder="Tên đăng nhập"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700 transition"
        >
          Đăng nhập
        </button>
        <p className="mt-4 text-center text-sm">
          Chưa có tài khoản?{" "}
          <button
            type="button"
            className="text-green-600 hover:underline"
            onClick={() => {
              navigate("/register");
            }}
          >
            Đăng ký
          </button>
        </p>
      </form>
    </div>
  );
}
