import React from 'react';

const AdminDashboardPage: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">LMS Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded shadow p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-green-600 mb-2">120</div>
          <div className="text-gray-700">Tổng số khóa học</div>
          <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
            <div className="bg-green-500 h-3 rounded-full" style={{ width: '80%' }}></div>
          </div>
          <div className="text-sm text-gray-500 mt-1">Tỉ lệ enroll/completed: 80%</div>
        </div>
        <div className="bg-white rounded shadow p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">1,200</div>
          <div className="text-gray-700">Lượng truy cập/tháng</div>
          <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
            <div className="bg-blue-500 h-3 rounded-full" style={{ width: '60%' }}></div>
          </div>
          <div className="text-sm text-gray-500 mt-1">Hoàn thành khóa học: 60%</div>
        </div>
      </div>
      <div className="bg-white rounded shadow p-6">
        <div className="font-bold mb-2">Biểu đồ tiến độ học tập/KPI (demo)</div>
        <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400">[Chart/KPI sẽ hiển thị ở đây]</div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
