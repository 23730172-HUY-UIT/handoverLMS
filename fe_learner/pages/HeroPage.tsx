import React from 'react';

interface HeroPageProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export default function HeroPage({ onLoginClick, onRegisterClick }: HeroPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-100 via-lime-50 to-white">
      <header className="flex justify-between items-center px-8 py-6">
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold text-green-700">elite</span>
          <span className="bg-green-600 text-white rounded px-2 py-1 text-xs ml-2">training</span>
        </div>
        <nav className="hidden md:flex gap-8 text-gray-700 font-semibold">
          <a href="#" className="hover:text-green-600">TRANG CHỦ</a>
          <a href="#" className="hover:text-green-600">KHÓA HỌC</a>
          <a href="#" className="hover:text-green-600">LỘ TRÌNH PHÁT TRIỂN</a>
          <a href="#" className="hover:text-green-600">VỀ CHÚNG TÔI</a>
        </nav>
        <div className="flex gap-2">
          <button onClick={onLoginClick} className="px-4 py-2 rounded bg-green-600 text-white font-semibold hover:bg-green-700 transition">Đăng nhập</button>
          <button onClick={onRegisterClick} className="px-4 py-2 rounded border border-green-600 text-green-700 font-semibold hover:bg-green-600 hover:text-white transition">Đăng ký</button>
        </div>
      </header>
      <main className="flex flex-col items-center justify-center flex-1 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">From Learning to Leading</h1>
        <p className="text-lg md:text-xl mb-8 text-gray-700">Unlock your potential. Grow with us.</p>
        <button className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow hover:bg-green-700 transition">ĐĂNG KÝ NGAY</button>
        <div className="mt-12 w-full max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-6">
            <img src="https://img.freepik.com/free-vector/online-certification-illustration_23-2148575637.jpg" alt="Development Training" className="w-40 h-40 object-cover rounded-lg" />
            <div className="flex-1 text-left">
              <h2 className="text-2xl font-bold mb-2 text-green-700">DEVELOPMENT TRAINING PROGRAM IN 2025</h2>
              <p className="mb-4 text-gray-700">Chương trình đào tạo phát triển kỹ năng, cập nhật xu hướng mới nhất, đồng hành cùng chuyên gia.</p>
              <button className="bg-green-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition">STUDY NOW</button>
            </div>
          </div>
        </div>
        <div className="mt-16 bg-white rounded-xl shadow p-8 w-full max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-2 text-gray-900">UNLOCK YOUR POTENTIAL<br/>GROW WITH US</h3>
          <button className="mt-4 bg-green-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-green-700 transition">ĐĂNG KÝ NGAY</button>
        </div>
      </main>
      <footer className="mt-12 py-8 bg-white text-gray-600 text-center text-sm">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto px-4 gap-4">
          <div>
            <span className="font-bold text-green-700">elite</span> Training 2025
          </div>
          <div className="flex gap-8">
            <span>Khám phá</span>
            <span>Về chúng tôi</span>
            <span>Liên hệ</span>
          </div>
          <div>
            <span>Địa chỉ: Số 1, Đường Sáng Tạo, TP.HCM</span>
          </div>
        </div>
        <div className="mt-4">©2025 ELITE TRAINING. All rights reserved</div>
      </footer>
    </div>
  );
}
