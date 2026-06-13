import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from './useTheme';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { colors, themeColors, isDarkMode } = useTheme();
  const [email, setEmail] = useState('user@domain.com');
  const stats = [
  { id: '1', label: 'Movies Watched' },
  { id: '2', label: 'Favorites' },
  { id: '3', label: 'Watchlist' },
];

  useEffect(() => {
    AsyncStorage.getItem('userEmail').then(val => { if (val) setEmail(val); });
  }, []);

  const userInitial = email.charAt(0).toUpperCase();
  const username = email.split('@')[0];

  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: colors.background }} 
      contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom + 20 }}
      bounces={false}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 50, justifyContent: 'space-between' }}>
        <TouchableOpacity onPress={() => navigation.openDrawer()} style={{ padding: 6 }}>
          <Text style={{ fontSize: 24, color: colors.text }}>☰</Text>
        </TouchableOpacity>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: '900' }}>PROFILE</Text>
        <View style={{ width: 34 }} />
        <FlatList
  data={stats}
  keyExtractor={(item) => item.id}
  contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 10 }}
  renderItem={({ item }) => (
    <View
      style={{
        padding: 12,
        marginBottom: 10,
        backgroundColor: colors.cardBg,
        borderWidth: 1,
        borderColor: colors.inputBorder,
        borderRadius: 10,
      }}
    >
      <Text style={{ color: colors.text, fontWeight: '600' }}>
        {item.label}
      </Text>
    </View>
  )}
/>
      </View>

      <View style={{ marginHorizontal: 16, marginTop: 30, backgroundColor: colors.cardBg, borderRadius: 16, borderWidth: 1, borderColor: colors.inputBorder, padding: 30, alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, backgroundColor: themeColors.orange }} />
        
        <View style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: isDarkMode ? '#1F2937' : '#E5E7EB', justifyContent: 'center', alignItems: 'center', marginBottom: 16, borderWidth: 3, borderColor: themeColors.orange }}>
          <Text style={{ color: themeColors.orange, fontSize: 38, fontWeight: '900' }}>{userInitial}</Text>
        </View>

        <Text style={{ color: colors.text, fontSize: 24, fontWeight: '800' }}>{username}</Text>
        <Text style={{ color: colors.subtitle, fontSize: 14, marginTop: 4, fontWeight: '500' }}>{email}</Text>
        
        <View style={{ width: '100%', marginTop: 25, backgroundColor: isDarkMode ? '#111827' : '#F3F4F6', paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.inputBorder, alignItems: 'center' }}>
          <Text style={{ fontSize: 14, color: colors.text, fontWeight: '600' }}>
            System Interface Status: <Text style={{ color: themeColors.orange, fontWeight: '900' }}>{isDarkMode ? 'DARK MODE' : 'LIGHT MODE'}</Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}