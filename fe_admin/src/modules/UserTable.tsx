import React from 'react';

interface UserTableProps {
  users: any[];
  onEdit: (user: any) => void;
}

export default function UserTable({ users, onEdit }: UserTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-gradient-to-r from-green-600 to-lime-400 text-white">
            <th className="py-3 px-4 text-left font-bold">Tên</th>
            <th className="py-3 px-4 text-left font-bold">Username</th>
            <th className="py-3 px-4 text-left font-bold">Email</th>
            <th className="py-3 px-4 text-left font-bold">Vai trò</th>
            <th className="py-3 px-4 text-left font-bold">Level</th>
            <th className="py-3 px-4 text-left font-bold">Title</th>
            <th className="py-3 px-4 text-center font-bold">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="border-b hover:bg-lime-50 transition">
              <td className="py-2 px-4 font-semibold text-green-700">{user.name}</td>
              <td className="py-2 px-4 text-gray-500">{user.username}</td>
              <td className="py-2 px-4 text-blue-600">{user.email}</td>
              <td className="py-2 px-4">
                <span className="text-xs bg-gray-200 px-2 py-1 rounded">{user.role}</span>
              </td>
              <td className="py-2 px-4">
                {user.level && <span className="text-xs bg-lime-200 px-2 py-1 rounded">{user.level}</span>}
              </td>
              <td className="py-2 px-4">
                {user.title && <span className="text-xs bg-yellow-200 px-2 py-1 rounded">{user.title}</span>}
              </td>
              <td className="py-2 px-4 text-center">
                <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition" onClick={() => onEdit(user)}>Sửa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
