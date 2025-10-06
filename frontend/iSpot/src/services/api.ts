import axios from 'axios';
import { Spot, CreateSpotRequest } from '../types';

// 后端 API 基础地址
const API_BASE = 'http://10.0.2.2:5000/api'; // 安卓模拟器用 10.0.2.2 访问本地

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// 获取附近点位
export const getNearbySpots = async (latitude: number, longitude: number, maxDistance: number = 5000) => {
  const response = await api.get('/spots/nearby', {
    params: { latitude, longitude, maxDistance }
  });
  return response.data;
};

// 创建点位
export const createSpot = async (spotData: CreateSpotRequest) => {
  const response = await api.post('/spots', spotData);
  return response.data;
};

// 点赞点位
export const likeSpot = async (spotId: string) => {
  const response = await api.patch(`/spots/${spotId}/like`);
  return response.data;
};

// 获取所有点位
export const getAllSpots = async () => {
  const response = await api.get('/spots');
  return response.data;
};