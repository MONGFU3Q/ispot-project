import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, Modal, TextInput, Button, Text } from 'react-native';
import { MapView, Marker, LocationStyle } from 'react-native-amap3d';
import { Spot } from '../types';
import { createSpot, getNearbySpots } from '../services/api';

export default function MapScreen() {
  const [spots, setSpots] = useState<Spot[]>([]);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [newSpot, setNewSpot] = useState({ title: '', description: '' });
  const [selectedLocation, setSelectedLocation] = useState<[number, number] | null>(null);

  // 加载附近点位
  const loadNearbySpots = async (lat: number, lng: number) => {
    try {
      console.log('正在加载附近点位...', lat, lng);
      const response = await getNearbySpots(lat, lng, 5000);
      setSpots(response.data);
      console.log(`加载到 ${response.data.length} 个点位`);
    } catch (error) {
      console.error('加载点位失败:', error);
      Alert.alert('错误', '加载附近点位失败，请检查后端服务是否运行');
    }
  };

  // 用户定位成功
  const onLocation = (event: any) => {
    const { latitude, longitude } = event;
    console.log('用户位置:', latitude, longitude);
    setUserLocation([longitude, latitude]);
    loadNearbySpots(latitude, longitude);
  };

  // 地图长按事件 - 创建点位
  const handleMapPress = (event: any) => {
    if (event.nativeEvent.latLng) {
      const { latitude, longitude } = event.nativeEvent.latLng;
      console.log('选择的位置:', latitude, longitude);
      setSelectedLocation([longitude, latitude]);
      setModalVisible(true);
    }
  };

  // 发布新点位
  const handlePublishSpot = async () => {
    if (!selectedLocation || !newSpot.title.trim()) {
      Alert.alert('提示', '请填写点位标题');
      return;
    }

    try {
      console.log('发布点位:', newSpot.title);
      await createSpot({
        title: newSpot.title,
        description: newSpot.description,
        latitude: selectedLocation[1], // 纬度
        longitude: selectedLocation[0], // 经度
        type: 'poi',
        creator: 'iSpot用户'
      });

      setModalVisible(false);
      setNewSpot({ title: '', description: '' });
      
      // 重新加载附近点位
      if (userLocation) {
        loadNearbySpots(userLocation[1], userLocation[0]);
      }
      
      Alert.alert('成功', '点位发布成功！');
    } catch (error) {
      console.error('发布失败:', error);
      Alert.alert('发布失败', '请检查网络连接和后端服务');
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        locationEnabled={true}
        locationStyle={LocationStyle.NORMAL}
        onLocation={onLocation}
        onPress={handleMapPress}
      >
        {/* 渲染附近点位 */}
        {spots.map(spot => (
          <Marker
            key={spot._id}
            coordinate={{
              latitude: spot.location.coordinates[1],
              longitude: spot.location.coordinates[0]
            }}
            title={spot.title}
            description={spot.creator}
            onPress={() => {
              Alert.alert(spot.title, spot.description || '暂无描述');
            }}
          />
        ))}
      </MapView>

      {/* 发布点位弹窗 */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>创建新点位</Text>
            
            <TextInput
              placeholder="点位标题 *"
              value={newSpot.title}
              onChangeText={(text) => setNewSpot({...newSpot, title: text})}
              style={styles.input}
              placeholderTextColor="#999"
            />
            
            <TextInput
              placeholder="描述（可选）"
              value={newSpot.description}
              onChangeText={(text) => setNewSpot({...newSpot, description: text})}
              style={[styles.input, styles.textArea]}
              multiline={true}
              numberOfLines={3}
              placeholderTextColor="#999"
            />
            
            <View style={styles.buttonRow}>
              <Button title="取消" onPress={() => setModalVisible(false)} />
              <Button title="发布" onPress={handlePublishSpot} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },
  modalContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0,0,0,0.5)' 
  },
  modalContent: { 
    backgroundColor: 'white', 
    padding: 20, 
    borderRadius: 10, 
    width: '80%' 
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center'
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 12,
    marginBottom: 10, 
    borderRadius: 5 
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top'
  },
  buttonRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-around',
    marginTop: 10
  }
});