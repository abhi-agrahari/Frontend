import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { api } from '../../api';

export default function HistoryScreen() {
  const [history, setHistory] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const fetchHistory = async () => {
    try {
      const resp = await api.getHistory();
      setHistory(resp.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchHistory();
    setRefreshing(false);
  };

  const renderAdviceSummary = (advice) => {
    if (!advice) return "";
    if (Array.isArray(advice)) {
      return advice.join(' | ');
    }
    const parts = [];
    if (advice.good && advice.good.length) parts.push(...advice.good);
    if (advice.improve && advice.improve.length) parts.push(...advice.improve);
    if (advice.general && advice.general.length) parts.push(...advice.general);
    return parts.join(' | ');
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => router.push({
        pathname: '/feedback',
        params: { 
          stream_url: item.url, 
          advice: JSON.stringify(item.advice),
          graph_data: JSON.stringify(item.graph_data)
        }
      })}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.dateText}>{item.date}</Text>
        <Text style={styles.arrowIcon}>→</Text>
      </View>
      <Text style={styles.adviceSummary} numberOfLines={2}>
        {renderAdviceSummary(item.advice)}
      </Text>
      <Text style={styles.urlText} numberOfLines={1}>{item.url}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sprint History</Text>
      <FlatList
        data={history}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No analysis history found.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginTop: 60, marginBottom: 20 },
  listContainer: { paddingBottom: 40 },
  card: { backgroundColor: '#1c1c1e', padding: 20, borderRadius: 15, marginBottom: 15, borderLeftWidth: 3, borderLeftColor: '#007AFF' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  dateText: { color: '#007AFF', fontSize: 14, fontWeight: 'bold' },
  arrowIcon: { color: '#888', fontSize: 18 },
  adviceSummary: { color: '#fff', fontSize: 16, marginBottom: 8, lineHeight: 22 },
  urlText: { color: '#555', fontSize: 12 },
  emptyContainer: { flex: 1, height: 300, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#888', fontSize: 16 }
});
