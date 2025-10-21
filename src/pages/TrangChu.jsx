import React, { useEffect, useState } from "react";
import axios from "axios";

function NhanVienList() {
  const [nhanVien, setNhanVien] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/nhanvien")
      .then(res => setNhanVien(res.data))
      .catch(err => console.error("Lỗi khi lấy dữ liệu:", err));
  }, []);

  return (
    <div>
      <h2>Danh sách nhân viên</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Mã NV</th>
            <th>Tên NV</th>
            <th>Phòng</th>
            <th>Chức vụ</th>
            <th>Lương cơ bản</th>
          </tr>
        </thead>
        <tbody>
          {nhanVien.map(nv => (
            console.log(nv) || 
            <tr key={nv.ma_nv}>
              <td>{nv.ma_nv}</td>
              <td>{nv.ten_nv}</td>
              <td>{nv.ma_phong}</td>
              <td>{nv.ma_chuc_vu}</td>
              <td>{nv.muc_luong_cb}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default NhanVienList;

