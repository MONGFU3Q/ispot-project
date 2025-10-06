export interface Spot {
  _id: string;
  title: string;
  description: string;
  type: 'activity' | 'poi';
  location: {
    type: 'Point';
    coordinates: [number, number]; // [经度, 纬度]
  };
  creator: string;
  likes: number;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateSpotRequest {
  title: string;
  description?: string;
  type: 'activity' | 'poi';
  latitude: number;
  longitude: number;
  creator: string;
}