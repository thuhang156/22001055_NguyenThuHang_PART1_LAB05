require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;

// Kết nối với MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB:', err));

// Middleware
app.use(express.urlencoded({ extended: true })); // Xử lý dữ liệu từ form
app.use(express.json()); // Xử lý dữ liệu JSON
app.use(express.static('public')); // Cung cấp các file tĩnh

// Thêm thư viện swagger
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Định nghĩa các tùy chọn cho Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0', // Phiên bản OpenAPI
        info: {
            title: 'Product & Supplier API',
            version: '1.0.0',
            description: 'Tài liệu API cho ứng dụng quản lý sản phẩm và nhà cung cấp.'
        },
        servers: [{
            url: 'http://localhost:3000',
            description: 'Máy chủ cục bộ'
        }]
    },
    // Đường dẫn đến các file chứa route và comments mô tả API
    apis: ['./routes/productRoutes.js', './routes/supplierRoutes.js'],
};

// Khởi tạo swagger-jsdoc
const swaggerDocs = swaggerJsdoc(swaggerOptions);

// Cấu hình đường dẫn để hiển thị giao diện Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Cấu hình EJS làm view engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Import và sử dụng các Routes
const supplierRoutes = require('./routes/supplierRoutes');
const productRoutes = require('./routes/productRoutes');

app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// Route mặc định
app.get('/', (req, res) => {
    res.send('Welcome to the CRUD App!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});