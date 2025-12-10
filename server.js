const express = require('express');
const connectDB = require('./config/DBConfig');
const dotenv = require('dotenv');
const cors = require('cors');
const routes = require('./src/interface/routers/index');
const path = require('path');
const serverless = require('serverless-http');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

dotenv.config();

// 🟢 Create Express App
const app = express();
module.exports.handler = serverless(app);

// 🟢 Connect to Database
connectDB();

// 🟢 Middleware
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: '*', // ممكن تحدد الدومين بتاع الفرونت هنا بعدين
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 🟢 Swagger Setup
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'sham baba',
      version: '1.0.0',
      description: 'Swagger documentation for my Express API',
    },
    servers: [
      {
        url: 'http://localhost:5000', // ممكن تغيره حسب البيئة
      },
    ],
  },
  apis: [
    path.join(__dirname, './src/interface/routers/*.js')
  ]
};

const swaggerSpecs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// 🟢 Register Routes
app.use('/', routes);

// 🟢 Start Server
const PORT = 5000 || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
  console.log(`📄 Swagger UI available at http://0.0.0.0:${PORT}/api-docs`);
});