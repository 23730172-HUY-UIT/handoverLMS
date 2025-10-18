import React, { useState } from 'react';
import { register } from '../learnerApi/userApi';
import { Navigate, useNavigate } from 'react-router-dom';


export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('user');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // const onSwitchToLogin = () => {
  //   Navigate(`/login`);
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (password !== confirmPassword) {
      setTouched(true);
      return;
    }
    try {
      await register({ username, password, role, name, email });
      setSuccess('Đăng ký thành công! Hãy đăng nhập.');
      setUsername(''); setPassword(''); setConfirmPassword(''); setName(''); setEmail('');
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Đăng ký thất bại');
    }
  };
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Đăng ký</h2>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        {success && <div className="text-green-600 mb-2">{success}</div>}
        <input
          type="text"
          placeholder="Tên hiển thị"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <input
          type="text"
          placeholder="Tên đăng nhập"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Nhập lại mật khẩu"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          className={`w-full mb-4 p-2 border rounded ${touched && password !== confirmPassword ? 'border-red-500' : ''}`}
          required
        />
        {touched && password !== confirmPassword && (
          <div className="text-red-500 text-sm mb-2">Mật khẩu không khớp</div>
        )}
        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        >
          <option value="user">Người dùng</option>
          <option value="admin">Quản trị viên</option>
        </select>
        <button
          type="submit"
          onClick={() => navigate(`/login`)}
          className="w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700 transition"
          disabled={!username || !password || !name || !email || password !== confirmPassword}
        >
          Đăng ký
        </button>
        <p className="mt-4 text-center text-sm">
          Đã có tài khoản?{' '}
          <button type="button" className="text-green-600 hover:underline" >
            Đăng nhập
          </button>
        </p>
      </form>
    </div>
  );
}
