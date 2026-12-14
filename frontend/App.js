import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ScannerScreen from './screens/ScannerScreen';
import HistoriqueScreen from './screens/HistoriqueScreen';
import ProfilScreen from './screens/ProfilScreen';


const Tab = createBottomTabNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <LoginScreen onLogin={(userData) => setUser(userData)} />;
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Accueil: 'leaf-outline',
              Scanner: 'scan-outline',
              Historique: 'time-outline',
              Profil: 'person-outline',
            };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#4CAF82',
          tabBarInactiveTintColor: '#A0B8AE',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#F0F7F3',
            paddingBottom: 8,
            paddingTop: 4,
            height: 65,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
          headerShown: false,
        })}
      >
        <Tab.Screen name="Accueil">{() => <HomeScreen user={user} />}</Tab.Screen>
        <Tab.Screen name="Scanner">{() => <ScannerScreen user={user} />}</Tab.Screen>
        <Tab.Screen name="Historique">{() => <HistoriqueScreen user={user} />}</Tab.Screen>
        <Tab.Screen name="Profil">{() => <ProfilScreen user={user} onLogout={() => setUser(null)} />}</Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}