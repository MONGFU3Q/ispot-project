const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ispot';

const connectDB = async () => {
  try {
    console.log('🔄 正在连接 MongoDB...');
    console.log(`📍 连接地址: ${MONGODB_URI}`);
    
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB 连接成功!');
    console.log(`🗄️  数据库: ${mongoose.connection.db.databaseName}`);
    
  } catch (error) {
    console.error('❌ MongoDB 连接失败:');
    console.error('   请确保 MongoDB 服务已启动: net start MongoDB');
    console.error('   错误详情:', error.message);
    process.exit(1);
  }
};

// 连接事件监听
mongoose.connection.on('connected', () => {
  console.log('🟢 Mongoose 已连接到 MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('🔴 Mongoose 连接错误:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('🟡 Mongoose 连接已断开');
});

module.exports = connectDB;