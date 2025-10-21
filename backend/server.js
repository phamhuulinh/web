// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const routes = require('./routes');

app.use(cors());
app.use(express.json());

// Gắn routes
app.use('/api', routes);

app.listen(5000, () => {
  console.log('🚀 Server đang chạy tại http://localhost:5000');
});
