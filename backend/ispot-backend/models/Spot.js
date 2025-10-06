const mongoose = require('mongoose');

const spotSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, '点位标题是必需的'],
    trim: true,
    maxlength: [100, '标题不能超过100个字符']
  },
  description: {
    type: String,
    maxlength: [500, '描述不能超过500个字符']
  },
  type: {
    type: String,
    enum: ['activity', 'poi'],
    default: 'poi'
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [经度, 纬度]
      required: true,
      validate: {
        validator: function(coords) {
          return coords.length === 2 && 
                 coords[0] >= -180 && coords[0] <= 180 &&
                 coords[1] >= -90 && coords[1] <= 90;
        },
        message: '坐标格式无效'
      }
    }
  },
  creator: {
    type: String,
    default: '匿名用户'
  },
  images: [String],
  likes: {
    type: Number,
    default: 0
  },
  startTime: Date
}, {
  timestamps: true
});

// 创建地理空间索引 - 实现"附近搜索"的关键！
spotSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Spot', spotSchema);