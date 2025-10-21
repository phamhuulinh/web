import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ThanhDieuHuong from './components/ThanhDieuHuong';
import TrangChu from './pages/TrangChu';
import PhongBan from './pages/PhongBan';
import ChucVu from './pages/ChucVu';
import NhanVien from './pages/NhanVien';
import ChamCong from './pages/ChamCong';
import BaoCaoLuong from './pages/BaoCaoLuong';
import AdminPanel from './pages/AdminPanel';
import './css/App.css';

function App() {
  return (
    <div className="app-container">
      <div className="sidebar">
        <ThanhDieuHuong />
      </div>
      <div className="app-content">
        <Routes>
          <Route path="/" element={<TrangChu />} />
          <Route path="/trangchu" element={<TrangChu />} />
          <Route path="/phongban" element={<PhongBan />} />
          <Route path="/chucvu" element={<ChucVu />} />
          <Route path="/nhanvien" element={<NhanVien />} />
          <Route path="/chamcong" element={<ChamCong />} />
          <Route path="/baocaoluong" element={<BaoCaoLuong />} />
          <Route path="/adminpanel" element={<AdminPanel />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
