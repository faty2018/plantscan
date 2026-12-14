import { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert, ActivityIndicator, RefreshControl
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';

const API_URL = 'http://172.30.2.194:5000';

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFavorites = async () => {
    try {
      const response = await axios.get(`${API_URL}/favorites`);
      setFavorites(response.data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les favoris.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Recharger à chaque fois qu'on revient sur cette page
  useFocusEffect(
    useCallback(() => {
      fetchFavorites();
    }, [])
  );

  const deleteFavorite = (id) => {
    Alert.alert(
      'Supprimer / Delete',
      'Voulez-vous supprimer ce favori ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer', style: 'destructive',
          onPress: async () => {
            try {
              await axios.delete(`${API_URL}/favorites/${id}`);
              setFavorites(favorites.filter(f => f.id !== id));
            } catch {
              Alert.alert('Erreur', 'Impossible de supprimer.');
            }
          }
        }
      ]
    );
  };

  const getSeverityIcon = (classe) => {
    if (classe.includes('healthy')) return '🟢';
    return '🟡';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF82" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchFavorites(); }} colors={['#4CAF82']} />
      }
    >
      <Text style={styles.title}>Favoris / Favorites ❤️</Text>
      <Text style={styles.subtitle}>{favorites.length} plante(s) sauvegardée(s)</Text>

      {favorites.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🌿</Text>
          <Text style={styles.emptyText}>Aucun favori pour l'instant</Text>
          <Text style={styles.emptySubtext}>No favorites yet</Text>
        </View>
      )}

      {favorites.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardLeft}>
            <Text style={styles.cardSeverity}>{getSeverityIcon(item.classe)}</Text>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{item.nom_fr}</Text>
              <Text style={styles.cardClass}>{item.classe}</Text>
              <Text style={styles.cardConfidence}>Confiance : {item.confiance}</Text>
              <Text style={styles.cardDate}>📅 {item.date}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => deleteFavorite(item.id)}>
            <Text style={styles.deleteBtn}>🗑️</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5FBF7', padding: 20, paddingTop: 60 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5FBF7' },
  title: { fontSize: 24, fontWeight: '700', color: '#2D4A3E', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#7A9E8E', marginBottom: 24 },
  emptyContainer: { alignItems: 'center', marginTop: 80 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, color: '#2D4A3E', fontWeight: '600' },
  emptySubtext: { fontSize: 14, color: '#7A9E8E', marginTop: 4 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  cardSeverity: { fontSize: 28 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 15, fontWeight: '600', color: '#2D4A3E' },
  cardClass: { fontSize: 11, color: '#7A9E8E', marginTop: 2 },
  cardConfidence: { fontSize: 12, color: '#4CAF82', marginTop: 2 },
  cardDate: { fontSize: 11, color: '#7A9E8E', marginTop: 4 },
  deleteBtn: { fontSize: 22 },
});