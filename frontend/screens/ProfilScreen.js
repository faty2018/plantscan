import { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Alert, ScrollView, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import { API_URL } from '../src/config';

export default function ProfilScreen({ user, onLogout }) {
  const [stats, setStats] = useState({ total: 0, malades: 0, saines: 0 });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API_URL}/scans/${user?.id}`);
      const scans = res.data;
      const malades = scans.filter(s => !s.classe.includes('healthy')).length;
      const saines = scans.filter(s => s.classe.includes('healthy')).length;
      setStats({ total: scans.length, malades, saines });
    } catch {
      console.log('Erreur stats');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchStats(); }, []));

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Voulez-vous vraiment vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Déconnecter', style: 'destructive', onPress: onLogout }
      ]
    );
  };

  const menuItems = [
    { icon: 'notifications-outline', label: 'Notifications', color: '#4CAF82' },
    { icon: 'shield-checkmark-outline', label: 'Confidentialité', color: '#4CAF82' },
    { icon: 'information-circle-outline', label: 'À propos de PlantScan', color: '#4CAF82' },
    { icon: 'help-circle-outline', label: 'Aide & Support', color: '#4CAF82' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header profil */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.nom?.[0]?.toUpperCase()}</Text>
        </View>
        <Text style={styles.userName}>{user?.nom}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      {/* Stats */}
      {loading ? (
        <ActivityIndicator color="#4CAF82" style={{ marginVertical: 20 }} />
      ) : (
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="scan-outline" size={22} color="#4CAF82" />
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total scans</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="warning-outline" size={22} color="#FF9800" />
            <Text style={styles.statNumber}>{stats.malades}</Text>
            <Text style={styles.statLabel}>Malades</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="checkmark-circle-outline" size={22} color="#4CAF82" />
            <Text style={styles.statNumber}>{stats.saines}</Text>
            <Text style={styles.statLabel}>Saines</Text>
          </View>
        </View>
      )}

      {/* Menu */}
      <View style={styles.menuCard}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.menuItem, index < menuItems.length - 1 && styles.menuItemBorder]}
          >
            <View style={styles.menuLeft}>
              <View style={styles.menuIconCircle}>
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#A0B8AE" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={22} color="#FF6B6B" />
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>

      <Text style={styles.version}>PlantScan Maroc v1.0 🌿</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5FBF7', padding: 20, paddingTop: 60 },
  profileHeader: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#4CAF82', justifyContent: 'center', alignItems: 'center', marginBottom: 12, elevation: 6, shadowColor: '#4CAF82', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  avatarText: { color: '#FFFFFF', fontSize: 32, fontWeight: '700' },
  userName: { fontSize: 20, fontWeight: '700', color: '#2D4A3E', marginBottom: 4 },
  userEmail: { fontSize: 13, color: '#7A9E8E' },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, alignItems: 'center', gap: 4, elevation: 2 },
  statNumber: { fontSize: 20, fontWeight: '700', color: '#2D4A3E' },
  statLabel: { fontSize: 10, color: '#7A9E8E', textAlign: 'center' },
  menuCard: { backgroundColor: '#FFFFFF', borderRadius: 20, marginBottom: 16, elevation: 2, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: '#F0F7F3' },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuIconCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F0F7F3', justifyContent: 'center', alignItems: 'center' },
  menuLabel: { fontSize: 14, color: '#2D4A3E', fontWeight: '500' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: '#FFF0F0', borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1.5, borderColor: '#FFCDD2' },
  logoutText: { color: '#FF6B6B', fontSize: 15, fontWeight: '700' },
  version: { textAlign: 'center', color: '#A0B8AE', fontSize: 12, marginBottom: 30 },
});