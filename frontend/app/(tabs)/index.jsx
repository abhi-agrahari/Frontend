import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../../api';

export default function HomeScreen() {
  const [user, setUser] = useState({ name: 'Athlete' });
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const data = await AsyncStorage.getItem('user');
      if (data) setUser(JSON.parse(data));
    };
    fetchUser();
  }, []);

  const pickVideo = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setVideo(result.assets[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!video) return Alert.alert('Error', 'Please select a video first');

    setLoading(true);
    const formData = new FormData();
    formData.append('file', {
      uri: video.uri,
      name: 'sprint_video.mp4',
      type: 'video/mp4',
    });

    try {
      const resp = await api.analyze(formData);
      router.push({
        pathname: '/feedback',
        params: { 
          stream_url: resp.data.stream_url, 
          advice: JSON.stringify(resp.data.advice),
          graph_data: JSON.stringify(resp.data.graph_data)
        }
      });
    } catch (err) {
      Alert.alert('Analysis Failed', 'There was an error processing your video.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* App Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>Sprinter Analysis</Text>
        <Text style={styles.greeting}>Hello, {user.name} 👋</Text>
        <Text style={styles.subtitle}>Upload your sprint video below to get AI biomechanics advice!</Text>
      </View>

      {/* Video Upload Section */}
      <View style={styles.uploadBox}>
        {video ? (
          <View style={{ alignItems: 'center' }}>
            <Text style={styles.videoText}>Video Selected! Ready to Analyze.</Text>
            <TouchableOpacity onPress={() => setVideo(null)}>
              <Text style={styles.changeText}>Change Video</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={{ alignItems: 'center' }} onPress={pickVideo}>
            <Text style={styles.pickerIcon}>📹</Text>
            <Text style={styles.pickerText}>Select Sprint Video</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Action Button Section */}
      {loading ? (
        <View style={{ alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Analyzing biomechanics... This may take a minute.</Text>
        </View>
      ) : (
        <TouchableOpacity 
          style={[styles.analyzeBtn, !video && { opacity: 0.5 }]} 
          onPress={handleAnalyze} 
          disabled={!video}
        >
          <Text style={styles.analyzeBtnText}>ANALYZE SPRINT</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 25 },
  header: { marginTop: 60, marginBottom: 40 },
  appTitle: { fontSize: 32, fontWeight: '900', color: '#007AFF', marginBottom: 15 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 16, color: '#aaa', marginTop: 8 },
  uploadBox: { height: 250, backgroundColor: '#1c1c1e', borderRadius: 20, borderWidth: 2, borderColor: '#333', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', marginBottom: 40 },
  pickerIcon: { fontSize: 50, marginBottom: 10 },
  pickerText: { color: '#007AFF', fontSize: 18, fontWeight: 'bold' },
  videoText: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  changeText: { color: '#888', textDecorationLine: 'underline' },
  analyzeBtn: { backgroundColor: '#007AFF', padding: 20, borderRadius: 15, alignItems: 'center' },
  analyzeBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  loadingText: { color: '#aaa', marginTop: 15, fontSize: 14 }
});
