const express = require('express');
const router = express.Router();
const Spot = require('../models/Spot');

// 获取所有点位
router.get('/', async (req, res) => {
  try {
    const spots = await Spot.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: spots.length,
      data: spots
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取点位失败',
      error: error.message
    });
  }
});

// 查询附近点位
router.get('/nearby', async (req, res) => {
  try {
    const { latitude, longitude, maxDistance = 5000, type } = req.query;
    
    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: '需要提供经纬度参数'
      });
    }
    
    const query = {
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: parseInt(maxDistance)
        }
      }
    };
    
    if (type && ['activity', 'poi'].includes(type)) {
      query.type = type;
    }
    
    const spots = await Spot.find(query)
      .sort({ createdAt: -1 })
      .limit(50);
    
    res.json({
      success: true,
      count: spots.length,
      data: spots
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '查询附近点位失败',
      error: error.message
    });
  }
});

// 创建新点位
router.post('/', async (req, res) => {
  try {
    const { title, description, type, latitude, longitude, creator } = req.body;
    
    if (!title || !latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: '标题和坐标是必需的'
      });
    }
    
    const spot = new Spot({
      title,
      description,
      type: type || 'poi',
      location: {
        type: 'Point',
        coordinates: [parseFloat(longitude), parseFloat(latitude)]
      },
      creator: creator || '匿名用户'
    });
    
    await spot.save();
    
    res.status(201).json({
      success: true,
      data: spot,
      message: '点位创建成功'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: '创建点位失败',
      error: error.message
    });
  }
});

module.exports = router;
