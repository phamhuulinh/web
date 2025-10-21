// routes.js
const express = require('express');
const router = express.Router();
const db = require('./db/connect');

// Lấy danh sách nhân viên
router.get('/nhanvien', (req, res) => {
  const sql = 'SELECT * FROM nhan_vien';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Thêm nhân viên mới
router.post('/api/nhanvien', (req, res) => {
  const { ma_nv, ten_nv, ma_phong, ma_chuc_vu, muc_luong_cb, thu_tu_vao_cty } = req.body;
  const sql = `
    INSERT INTO nhan_vien (ma_nv, ten_nv, ma_phong, ma_chuc_vu, muc_luong_cb, thu_tu_vao_cty)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(sql, [ma_nv, ten_nv, ma_phong, ma_chuc_vu, muc_luong_cb, thu_tu_vao_cty], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Thêm nhân viên thành công' });
  });
});

module.exports = router;
