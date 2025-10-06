import React from 'react';
import { StatusBar } from 'react-native';
import MapScreen from './src/components/MapScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <MapScreen />
    </>
  );
}
