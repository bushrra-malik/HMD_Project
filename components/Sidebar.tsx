import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Switch, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from './useTheme';
import { drawerStyles } from '../styles/drawerStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Sidebar({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const [email, setEmail] = useState('user@domain.com');

  useEffect(() => {
    AsyncStorage.getItem('userEmail').then(val => { if (val) setEmail(val); });
  }, []);

  const userInitial = email.charAt(0).toUpperCase();
  const username = email.split('@')[0];

  const handleSignOut = async () => {
    await AsyncStorage.removeItem('userEmail');
    navigation.closeDrawer();
    navigation.replace('Login');
  };

  return (
    <View style={[{ flex: 1, backgroundColor: colors.cardBg, paddingTop: insets.top + 10, paddingBottom: insets.bottom + 10, paddingHorizontal: 20 }]}>
      <View style={[drawerStyles.profileHeaderSection, { borderColor: colors.inputBorder }]}>
        <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: '#FF6B00', justifyContent: 'center', alignItems: 'center', marginBottom: 10 }}>
          <Text style={{ color: '#FFF', fontSize: 24, fontWeight: 'bold' }}>{userInitial}</Text>
        </View>
        <Text style={[drawerStyles.usernameText, { color: colors.text }]}>{username}</Text>
        <Text style={[drawerStyles.userEmailText, { color: colors.subtitle }]}>{email}</Text>
      </View>

<TouchableOpacity style={drawerStyles.menuItemRow} onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}>        <Text style={[drawerStyles.menuItemLabel, { color: colors.text }]}>🏠 Movie Explorer Feed</Text>
      </TouchableOpacity>

<TouchableOpacity style={drawerStyles.menuItemRow} onPress={() => navigation.navigate('MainTabs', { screen: 'Profile' })}>        <Text style={[drawerStyles.menuItemLabel, { color: colors.text }]}>👤 View My Profile</Text>
      </TouchableOpacity>

      <View style={drawerStyles.menuItemRow}>
        <Text style={[drawerStyles.menuItemLabel, { color: colors.text }]}>
          {isDarkMode ? '🌙 Dark Theme' : '☀️ Light Theme'}
        </Text>
        <Switch 
          value={isDarkMode} 
          onValueChange={toggleTheme} 
          trackColor={{ false: '#D1D5DB', true: '#FF6B00' }} 
          thumbColor={isDarkMode ? '#FFFFFF' : '#F4F3F4'} 
        />
      </View>

      <TouchableOpacity style={[drawerStyles.menuItemRow, drawerStyles.logoutRow, { borderColor: colors.inputBorder }]} onPress={handleSignOut}>
        <Text style={[drawerStyles.menuItemLabel, { color: '#FF3333' }]}>🚪 Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}