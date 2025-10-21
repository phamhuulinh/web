import React from "react";
import { Link } from "react-router-dom";
import '../css/ThanhDieuHuong.css';

function ThanhDieuHuong() {
    const menupages = [
        {path: '/trangchu', label: 'Trang Chủ', icon: '🏠'},
        {path: '/phongban', label: 'Phòng Ban', icon: '🏢'},
        {path: '/chucvu', label: 'Chức Vụ', icon: '👔'},
        {path: '/nhanvien', label: 'Nhân Viên', icon: '👨‍💼'},
        {path: '/chamcong', label: 'Chấm Công', icon: '🕒'},
        {path: '/baocaoluong', label: 'Báo Cáo Lương', icon: '📊'},
        {path: '/adminpanel', label: 'Admin Panel', icon: '🔧'},
    ];

    return (
        <div className="content-navigation">
            <div className="content-header">
                <h2>Hệ thống Quản lý</h2>
                <p>Nhân viên & Lương</p>

                <h4>Thông tin người đăng nhập</h4>
                <p>VD : Nguyễn Văn A</p>
            </div>
            <nav className="menu-page">
                <ul>
                    {menupages.map((page) => (
                        <li key={page.path}>
                            <Link to={page.path}>
                                {page.icon} {page.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}

export default ThanhDieuHuong;
