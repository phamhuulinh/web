// db/connect.js
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '00000',
  database: 'quanly_nhanvien'
});

db.connect(err => {
  if (err) {
    console.log('❌ Lỗi kết nối MySQL:', err);
  } else {
    console.log('✅ Kết nối MySQL thành công');
  }
});

module.exports = db;
