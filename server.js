require('dotenv').config(); // Load biến môi trường từ .env
const express = require('express');
const connectDB = require('./config/db');

// Import Routes
const roleRoutes = require('./routes/roleRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middleware để parse JSON body
app.use(express.json());

// Kết nối cơ sở dữ liệu
connectDB();

// Gắn Routes
// Các API của role sẽ có tiền tố là /roles (VD: GET /roles, GET /roles/:id/users)
app.use('/roles', roleRoutes); 

// Các API của user sẽ có tiền tố là /users (VD: GET /users, POST /users/enable)
app.use('/users', userRoutes);

// Chạy server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});