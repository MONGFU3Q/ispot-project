require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db/connection');

// 导入路由
const spotRoutes = require('./routes/spots');

const app = express();

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/spots', spotRoutes);

// 健康检查端点
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'iSpot 后端服务运行正常',
    timestamp: new Date().toISOString(),
    database: 'MongoDB',
    version: '1.0.0'
  });
});

// 根路径
app.get('/', (req, res) => {
  res.json({ 
    message: '欢迎使用 iSpot 后端 API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      spots: {
        getAll: 'GET /api/spots',
        getNearby: 'GET /api/spots/nearby?latitude=xxx&longitude=xxx',
        create: 'POST /api/spots',
        getById: 'GET /api/spots/:id',
        like: 'PATCH /api/spots/:id/like'
      }
    }
  });
});

// 启动服务器
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // 先连接数据库
    await connectDB();
    
    // 然后启动服务器
    app.listen(PORT, () => {
      console.log('🎉 ======================================');
      console.log('🚀 iSpot 后端服务器启动成功!');
      console.log(`📍 端口: ${PORT}`);
      console.log(`🌐 地址: http://localhost:${PORT}`);
      console.log(`🗄️  数据库: MongoDB`);
      console.log('📱 前端可以开始连接了!');
      console.log('🎉 ======================================');
    });
  } catch (error) {
    console.error('❌ 服务器启动失败:', error);
    process.exit(1);
  }
};

startServer();
