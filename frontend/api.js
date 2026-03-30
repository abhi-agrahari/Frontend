import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Platform } from 'react-native';
import Constants from 'expo-constants';

const getApiBase = () => {
    let hostIP = '127.0.0.1';
    
    // Attempt to extract the IP from Expo's debugger host URI
    const debuggerHost = Constants.expoConfig?.hostUri || Constants.manifest?.debuggerHost || Constants.manifest2?.extra?.expoGo?.debuggerHost;
    
    if (debuggerHost) {
        hostIP = debuggerHost.split(':')[0];
    } else if (Platform.OS === 'android') {
        hostIP = '10.0.2.2';
    }

    return `http://${hostIP}:5000/api`;
};

const API_BASE = getApiBase();

export const backend = axios.create({
  baseURL: API_BASE,
});

backend.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

import { router } from 'expo-router';

backend.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      router.replace('/auth/login');
    }
    return Promise.reject(error);
  }
);

export const api = {
  login: (data) => backend.post('/login', data),
  signup: (data) => backend.post('/signup', data),
  getProfile: () => backend.get('/profile'),
  updateProfile: (data) => backend.put('/profile', data),
  forgot_password: (data) => backend.post('/forgot_password', data),
  analyze: (formData) => backend.post('/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getHistory: () => backend.get('/history'),
};
