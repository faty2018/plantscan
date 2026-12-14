import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ user, navigation }) {
  const tips = [
    { icon: 'water-outline', color: '#4FC3F7', text: 'Arrosez tôt le matin pour éviter l\'évaporation', title: 'Arrosage' },
    { icon: 'sunny-outline', color: '#FFD54F', text: 'Évitez l\'exposition directe au soleil en été', title: 'Soleil' },
    { icon: 'bug-outline', color: '#EF9A9A', text: 'Inspectez les feuilles chaque semaine', title: 'Maladies' },
    { icon: 'leaf-outline', color: '#A5D6A7', text: 'Taillez les feuilles mortes régulièrement', title: 'Entretien' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bonjour, {user?.nom} 👋</Text>
          <Text style={styles.date}>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.nom?.[0]?.toUpperCase()}</Text>
        </View>
      </View>

      {/* Banner */}
      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>Analysez votre plante</Text>
          <Text style={styles.bannerSubtitle}>Détectez les maladies instantanément grâce à l'IA 🤖</Text>
          <TouchableOpacity style={styles.bannerButton}>
            <Ionicons name="scan-outline" size={18} color="#4CAF82" />
            <Text style={styles.bannerButtonText}>Scanner maintenant</Text>
          </TouchableOpacity>
        </View>
        <Ionicons name="leaf" size={80} color="rgba(255,255,255,0.2)" style={styles.bannerIcon} />
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Ionicons name="scan-outline" size={24} color="#4CAF82" />
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Scans</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle-outline" size={24} color="#4CAF82" />
          <Text style={styles.statNumber}>15</Text>
          <Text style={styles.statLabel}>Maladies détectées</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="star-outline" size={24} color="#4CAF82" />
          <Text style={styles.statNumber}>95%</Text>
          <Text style={styles.statLabel}>Précision</Text>
        </View>
      </View>

      {/* Tips */}
      <Text style={styles.sectionTitle}>Conseils du jour 💡</Text>
      <View style={styles.tipsGrid}>
        {tips.map((tip, index) => (
          <View key={index} style={styles.tipCard}>
            <View style={[styles.tipIconCircle, { backgroundColor: tip.color + '22' }]}>
              <Ionicons name={tip.icon} size={24} color={tip.color} />
            </View>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipText}>{tip.text}</Text>
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5FBF7', padding: 20, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  greeting: { fontSize: 20, fontWeight: '700', color: '#2D4A3E' },
  date: { fontSize: 13, color: '#7A9E8E', marginTop: 2, textTransform: 'capitalize' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#4CAF82', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  banner: { backgroundColor: '#4CAF82', borderRadius: 24, padding: 24, marginBottom: 20, overflow: 'hidden', elevation: 6, shadowColor: '#4CAF82', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 12 },
  bannerContent: { flex: 1 },
  bannerTitle: { fontSize: 20, fontWeight: '700', color: '#FFFFFF', marginBottom: 8 },
  bannerSubtitle: { fontSize: 13, color: '#E8F5EE', marginBottom: 16, lineHeight: 20 },
  bannerButton: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 12, alignSelf: 'flex-start' },
  bannerButtonText: { color: '#4CAF82', fontWeight: '700', fontSize: 13 },
  bannerIcon: { position: 'absolute', right: -10, top: -10 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, alignItems: 'center', gap: 4, elevation: 2 },
  statNumber: { fontSize: 18, fontWeight: '700', color: '#2D4A3E' },
  statLabel: { fontSize: 10, color: '#7A9E8E', textAlign: 'center' },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#2D4A3E', marginBottom: 14 },
  tipsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingBottom: 30 },
  tipCard: { width: '47%', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, elevation: 2 },
  tipIconCircle: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  tipTitle: { fontSize: 13, fontWeight: '700', color: '#2D4A3E', marginBottom: 4 },
  tipText: { fontSize: 11, color: '#7A9E8E', lineHeight: 16 },
});