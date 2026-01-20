
import React from 'react';
import { useAuth } from '../hooks/useAuth';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl">
      <h1 className="text-3xl font-bold text-brand-dark mb-4">
        Trang quản trị
      </h1>
      <p className="text-gray-700">
        Chào mừng trở lại, <span className="font-semibold">{user?.email}</span>!
      </p>
      <p className="text-gray-600 mt-2">
        Vai trò của bạn: <span className="font-semibold capitalize">{user?.role.replace('_', ' ')}</span>
      </p>
      <div className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-semibold text-brand-blue mb-4">Các chức năng quản lý</h2>
        <p className="text-gray-500">Đây là nơi để quản lý thông tin ngành học, FAQ, và dữ liệu tuyển sinh.</p>
        <div className="mt-4 space-x-4">
          <button className="bg-brand-blue text-white px-4 py-2 rounded-md hover:bg-blue-900">Quản lý Ngành học</button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">Quản lý FAQ</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
