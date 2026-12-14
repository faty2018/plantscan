import { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  Image, ActivityIndicator, ScrollView, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import { API_URL } from '../src/config';

export default function ScannerScreen({ user }) {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const pickImage = async (fromCamera) => {
    const permission = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission refusée', 'Autorisez l\'accès dans les paramètres.');
      return;
    }

    const picked = fromCamera
      ? await ImagePicker.launchCameraAsync({ quality: 0.8 })
      : await ImagePicker.launchImageLibraryAsync({ quality: 0.8 });

    if (!picked.canceled) {
      setImage(picked.assets[0].uri);
      setResult(null);
      setSaved(false);
      analyzeImage(picked.assets[0].uri);
    }
  };

  const analyzeImage = async (uri) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', { uri, type: 'image/jpeg', name: 'plant.jpg' });
      formData.append('user_id', user?.id?.toString());

const response = await axios.post(`${API_URL}/predict`, formData);
      setResult(response.data);
      setSaved(true);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de contacter le serveur.');
    } finally {
      setLoading(false);
    }
  };

  const isHealthy = result?.classe?.includes('healthy');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <Text style={styles.title}>Scanner</Text>
      <Text style={styles.subtitle}>Prenez une photo de la feuille pour l'analyser</Text>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => pickImage(true)}>
          <Ionicons name="camera-outline" size={28} color="#FFFFFF" />
          <Text style={styles.actionBtnText}>Caméra</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.actionBtnSecondary]} onPress={() => pickImage(false)}>
          <Ionicons name="image-outline" size={28} color="#4CAF82" />
          <Text style={[styles.actionBtnText, { color: '#4CAF82' }]}>Galerie</Text>
        </TouchableOpacity>
      </View>

      {/* Image preview */}
      {image && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.image} />
          {loading && (
            <View style={styles.imageOverlay}>
              <ActivityIndicator size="large" color="#FFFFFF" />
              <Text style={styles.overlayText}>Analyse en cours...</Text>
            </View>
          )}
        </View>
      )}

      {/* Placeholder */}
      {!image && (
        <View style={styles.placeholder}>
          <Ionicons name="leaf-outline" size={60} color="#B8DEC9" />
          <Text style={styles.placeholderText}>Aucune image sélectionnée</Text>
        </View>
      )}

      {/* Result */}
      {result && !loading && (
        <View style={styles.resultCard}>

          {/* Status badge */}
          <View style={[styles.badge, { backgroundColor: isHealthy ? '#E8F5E9' : '#FFF3E0' }]}>
            <Ionicons
              name={isHealthy ? 'checkmark-circle' : 'warning'}
              size={18}
              color={isHealthy ? '#4CAF82' : '#FF9800'}
            />
            <Text style={[styles.badgeText, { color: isHealthy ? '#4CAF82' : '#FF9800' }]}>
              {isHealthy ? 'Plante saine' : 'Maladie détectée'}
            </Text>
          </View>

          <Text style={styles.resultName}>{result.classe.replace(/_/g, ' ')}</Text>
          <Text style={styles.resultConfidence}>
            <Ionicons name="analytics-outline" size={14} color="#4CAF82" /> Confiance : {result.confiance}
          </Text>

          {/* Conseil OpenAI */}
          {result.conseil && (
            <View style={styles.conseilCard}>
              <View style={styles.conseilHeader}>
                <Ionicons name="bulb-outline" size={20} color="#FFD54F" />
                <Text style={styles.conseilTitle}>Conseils IA</Text>
              </View>
              <Text style={styles.conseilText}>{result.conseil}</Text>
            </View>
          )}

          {/* Sauvegardé */}
          <View style={styles.savedBadge}>
            <Ionicons name="checkmark-circle" size={16} color="#4CAF82" />
            <Text style={styles.savedText}>Sauvegardé dans l'historique</Text>
          </View>

          <Text style={styles.disclaimer}>
            ⚠️ Ce résultat est indicatif. Consultez un expert agricole.
          </Text>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5FBF7', padding: 20, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: '700', color: '#2D4A3E', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#7A9E8E', marginBottom: 24 },
  buttonRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  actionBtn: { flex: 1, backgroundColor: '#4CAF82', borderRadius: 16, padding: 18, alignItems: 'center', gap: 6, elevation: 4, shadowColor: '#4CAF82', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  actionBtnSecondary: { backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#4CAF82', elevation: 2 },
  actionBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  imageContainer: { borderRadius: 20, overflow: 'hidden', marginBottom: 20, elevation: 4 },
  image: { width: '100%', height: 260, resizeMode: 'cover' },
  imageOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', gap: 12 },
  overlayText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  placeholder: { height: 200, backgroundColor: '#FFFFFF', borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderWidth: 2, borderColor: '#E8F5EE', borderStyle: 'dashed', gap: 10 },
  placeholderText: { color: '#B8DEC9', fontSize: 14 },
  resultCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, marginBottom: 30, elevation: 3 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignSelf: 'flex-start', marginBottom: 12 },
  badgeText: { fontSize: 13, fontWeight: '600' },
  resultName: { fontSize: 18, fontWeight: '700', color: '#2D4A3E', marginBottom: 6 },
  resultConfidence: { fontSize: 13, color: '#4CAF82', fontWeight: '600', marginBottom: 16 },
  conseilCard: { backgroundColor: '#FFFDF0', borderRadius: 14, padding: 14, marginBottom: 14, borderLeftWidth: 3, borderLeftColor: '#FFD54F' },
  conseilHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  conseilTitle: { fontSize: 14, fontWeight: '700', color: '#2D4A3E' },
  conseilText: { fontSize: 13, color: '#555', lineHeight: 22 },
  savedBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  savedText: { fontSize: 12, color: '#4CAF82' },
  disclaimer: { fontSize: 11, color: '#A0B8AE', fontStyle: 'italic', textAlign: 'center' },
});