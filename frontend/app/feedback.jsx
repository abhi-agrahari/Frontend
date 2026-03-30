import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Video, ResizeMode } from 'expo-av';

export default function FeedbackScreen() {
  const { stream_url, advice } = useLocalSearchParams();
  
  let advices = { good: [], improve: [], general: [] };
  try {
    if (advice) {
      const parsed = JSON.parse(advice);
      if (Array.isArray(parsed)) {
        advices.general = parsed;
      } else {
        advices = parsed;
      }
    }
  } catch(e) {
    console.warn("Failed to parse advice", e);
  }

  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backBtn}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Analysis Result</Text>
      </View>

      {/* Advice Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💡 Coaching Advices</Text>
        
        {advices.good && advices.good.length > 0 && (
          <View style={styles.adviceGroup}>
            <Text style={[styles.groupTitle, {color: '#4CAF50'}]}>Good</Text>
            {advices.good.map((a, i) => (
              <View key={`good-${i}`} style={[styles.adviceCard, {borderLeftColor: '#4CAF50'}]}>
                <Text style={styles.adviceText}>{a}</Text>
              </View>
            ))}
          </View>
        )}
        
        {advices.improve && advices.improve.length > 0 && (
          <View style={styles.adviceGroup}>
            <Text style={[styles.groupTitle, {color: '#FF9800'}]}>To Improve</Text>
            {advices.improve.map((a, i) => (
              <View key={`imp-${i}`} style={[styles.adviceCard, {borderLeftColor: '#FF9800'}]}>
                <Text style={styles.adviceText}>{a}</Text>
              </View>
            ))}
          </View>
        )}

        {advices.general && advices.general.length > 0 && (
          <View style={styles.adviceGroup}>
            <Text style={[styles.groupTitle, {color: '#007AFF'}]}>General</Text>
            {advices.general.map((a, i) => (
              <View key={`gen-${i}`} style={styles.adviceCard}>
                <Text style={styles.adviceText}>{a}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Video Player */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎬 Processed Replay</Text>
        {stream_url ? (
          <Video
            source={{ uri: stream_url }}
            rate={1.0}
            volume={1.0}
            isMuted={false}
            resizeMode={ResizeMode.CONTAIN}
            shouldPlay
            isLooping
            useNativeControls
            style={styles.video}
          />
        ) : (
          <View style={styles.videoPlaceholder}>
            <Text style={{ color: '#888' }}>Loading Stream URL...</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { marginTop: 60, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center' },
  backBtn: { color: '#007AFF', fontSize: 18, marginRight: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  section: { padding: 20, marginTop: 10 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 15 },
  adviceGroup: { marginBottom: 15 },
  groupTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, textTransform: 'uppercase' },
  adviceCard: { backgroundColor: '#1c1c1e', padding: 15, borderRadius: 12, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#007AFF' },
  adviceText: { color: '#eee', fontSize: 15, lineHeight: 22 },
  video: { width: '100%', height: 400, borderRadius: 15, backgroundColor: '#1c1c1e' },
  videoPlaceholder: { height: 200, backgroundColor: '#1c1c1e', borderRadius: 15, justifyContent: 'center', alignItems: 'center' }
});
