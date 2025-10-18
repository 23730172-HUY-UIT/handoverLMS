import React from 'react';
import { useNavigate } from 'react-router-dom';

const adminNav = [
  { label: 'Khóa học', path: '/admin/courses' },
  { label: 'Tin tức', path: '/admin/news' },
  { label: 'Người dùng', path: '/admin/users' },
  { label: 'Quản lý hệ thống', path: '/admin/dashboard' },
];

const AdminHeader: React.FC = () => {
  const navigate = useNavigate();
  return (
    <header className="py-4 px-8 bg-gray-900 text-white flex items-center justify-between">
      <h1 className="text-3xl font-bold cursor-pointer" onClick={() => navigate('/admin/dashboard')}>Admin LMS</h1>
      <nav className="flex gap-8">
        {adminNav.map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="text-lg font-semibold hover:text-green-400 transition-colors"
          >
            {item.label}
          </button>
        ))}
        <button
          onClick={() => navigate('/')}
          className="ml-8 px-4 py-2 bg-green-500 rounded text-white font-semibold hover:bg-green-600 transition-colors"
        >
          Trở về giao diện học viên
        </button>
      </nav>
    </header>
  );
};

export default AdminHeader;
