import { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, Alert, ActivityIndicator,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import { API_URL } from '../src/config';

export default function HistoriqueScreen({ user }) {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchScans = async () => {
    try {
      const res = await axios.get(`${API_URL}/scans/${user?.id}`);
      setScans(res.data);
    } catch {
      Alert.alert('Erreur', 'Impossible de charger l\'historique.');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchScans(); }, []));

  const deleteScan = (id) => {
    Alert.alert('Supprimer', 'Voulez-vous supprimer ce scan ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer', style: 'destructive',
        onPress: async () => {
          await axios.delete(`${API_URL}/scans/${id}`);
          setScans(scans.filter(s => s.id !== id));
        }
      }
    ]);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF82" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historique</Text>
      <Text style={styles.subtitle}>{scans.length} scan(s) effectué(s)</Text>

      {scans.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="time-outline" size={64} color="#B8DEC9" />
          <Text style={styles.emptyText}>Aucun scan pour l'instant</Text>
          <Text style={styles.emptySubtext}>Scannez une plante pour commencer !</Text>
        </View>
      ) : (
        <FlatList
          data={scans}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => {
            const isHealthy = item.classe.includes('healthy');
            return (
              <View style={styles.card}>
                {/* Photo */}
                {item.photo_path && (
                  <Image
                    source={{ uri: `${API_URL}/uploads/${item.photo_path}` }}
                    style={styles.cardImage}
                  />
                )}
                <View style={styles.cardContent}>
                  {/* Badge */}
                  <View style={[styles.badge, { backgroundColor: isHealthy ? '#E8F5E9' : '#FFF3E0' }]}>
                    <Ionicons
                      name={isHealthy ? 'checkmark-circle' : 'warning'}
                      size={14}
                      color={isHealthy ? '#4CAF82' : '#FF9800'}
                    />
                    <Text style={[styles.badgeText, { color: isHealthy ? '#4CAF82' : '#FF9800' }]}>
                      {isHealthy ? 'Saine' : 'Malade'}
                    </Text>
                  </View>

                  <Text style={styles.cardName}>{item.classe.replace(/_/g, ' ')}</Text>
                  <Text style={styles.cardConfidence}>
                    <Ionicons name="analytics-outline" size={12} color="#4CAF82" /> {item.confiance}
                  </Text>
                  <Text style={styles.cardDate}>
                    <Ionicons name="calendar-outline" size={12} color="#A0B8AE" /> {item.date}
                  </Text>
                </View>

                {/* Delete */}
                <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteScan(item.id)}>
                  <Ionicons name="trash-outline" size={20} color="#EF9A9A" />
                </TouchableOpacity>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5FBF7', padding: 20, paddingTop: 60 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5FBF7' },
  title: { fontSize: 24, fontWeight: '700', color: '#2D4A3E', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#7A9E8E', marginBottom: 24 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 80 },
  emptyText: { fontSize: 16, fontWeight: '600', color: '#2D4A3E' },
  emptySubtext: { fontSize: 13, color: '#7A9E8E' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, marginBottom: 12, overflow: 'hidden', elevation: 2, flexDirection: 'row', alignItems: 'center' },
  cardImage: { width: 90, height: 90, resizeMode: 'cover' },
  cardContent: { flex: 1, padding: 12, gap: 4 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, alignSelf: 'flex-start' },
  badgeText: { fontSize: 11, fontWeight: '600' },
  cardName: { fontSize: 13, fontWeight: '700', color: '#2D4A3E' },
  cardConfidence: { fontSize: 12, color: '#4CAF82' },
  cardDate: { fontSize: 11, color: '#A0B8AE' },
  deleteBtn: { padding: 12 },
});