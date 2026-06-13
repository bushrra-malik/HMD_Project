import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Switch, ScrollView, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from './useTheme';
import { authStyles } from '../styles/authStyles';

const BACKEND_URL = 'http://10.0.2.2:5000/api';

export default function SignupScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { isDarkMode, toggleTheme, colors, themeColors } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string; general?: string }>({});

  const handleSignup = async () => {
    let localErrors: typeof errors = {};
    if (!email.trim()) localErrors.email = 'Email address is required.';
    if (!password) localErrors.password = 'Password identification is required.';
    if (password !== confirmPassword) localErrors.confirmPassword = 'The credentials strings do not match.';

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const resData = await response.json();

      if (response.ok && resData.success) {
        navigation.navigate('Login');
      } else {
        setErrors({ email: resData.message || 'Registration structural failure.' });
      }
    } catch (err) {
      setErrors({ general: 'Local server could not process the request.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={[authStyles.scrollContainer, { backgroundColor: colors.background, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]} keyboardShouldPersistTaps="handled">
      <View style={authStyles.themeToggleHeader}>
        <Text style={[authStyles.themeLabel, { color: colors.subtitle }]}>{isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}</Text>
        <Switch value={isDarkMode} onValueChange={toggleTheme} trackColor={{ false: '#D1D5DB', true: '#FF6B00' }} thumbColor={isDarkMode ? '#FFFFFF' : '#F4F3F4'} />
      </View>

      <View style={authStyles.formCard}>
        <View style={authStyles.brandingContainer}>
          <Text style={authStyles.brandEmoji}>🎞️</Text>
          <Text style={[authStyles.brandName, { color: themeColors.orange }]}>Kineto</Text>
        </View>

        <Text style={[authStyles.mainTitle, { color: colors.text, fontSize: 26 }]}>Sign Up</Text>
        <Text style={[authStyles.subTitleText, { color: colors.subtitle, marginBottom: 30 }]}>Create your account and jump into the cinema.</Text>

        {errors.general && <Text style={[authStyles.errorText, { textAlign: 'center' }]}>{errors.general}</Text>}

        <View style={authStyles.inputWrapper}>
          <Text style={[authStyles.inputFieldLabel, { color: errors.email ? '#FF3333' : colors.subtitle, backgroundColor: colors.background }]}>Email</Text>
          <TextInput style={[authStyles.outlineInput, { borderColor: errors.email ? '#FF3333' : colors.inputBorder, color: colors.text, backgroundColor: colors.inputBg }]} value={email} onChangeText={(v) => { setEmail(v); setErrors(p => ({ ...p, email: undefined })); }} placeholder="griyamason456@gmail.com" placeholderTextColor={isDarkMode ? '#555' : '#AAA'} autoCapitalize="none" />
        </View>
        {errors.email && <Text style={authStyles.errorText}>{errors.email}</Text>}

        <View style={authStyles.inputWrapper}>
          <Text style={[authStyles.inputFieldLabel, { color: errors.password ? '#FF3333' : colors.subtitle, backgroundColor: colors.background }]}>Password</Text>
          <TextInput style={[authStyles.outlineInput, { borderColor: errors.password ? '#FF3333' : colors.inputBorder, color: colors.text, backgroundColor: colors.inputBg }]} value={password} onChangeText={(v) => { setPassword(v); setErrors(p => ({ ...p, password: undefined })); }} placeholder="••••••••••••" placeholderTextColor={isDarkMode ? '#555' : '#AAA'} secureTextEntry />
        </View>
        {errors.password && <Text style={authStyles.errorText}>{errors.password}</Text>}

        <View style={authStyles.inputWrapper}>
          <Text style={[authStyles.inputFieldLabel, { color: errors.confirmPassword ? '#FF3333' : colors.subtitle, backgroundColor: colors.background }]}>Confirm Password</Text>
          <TextInput style={[authStyles.outlineInput, { borderColor: errors.confirmPassword ? '#FF3333' : colors.inputBorder, color: colors.text, backgroundColor: colors.inputBg }]} value={confirmPassword} onChangeText={(v) => { setConfirmPassword(v); setErrors(p => ({ ...p, confirmPassword: undefined })); }} placeholder="••••••••••••" placeholderTextColor={isDarkMode ? '#555' : '#AAA'} secureTextEntry />
        </View>
        {errors.confirmPassword && <Text style={authStyles.errorText}>{errors.confirmPassword}</Text>}

        <TouchableOpacity style={authStyles.orangeButton} onPress={handleSignup} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={authStyles.buttonText}>SIGNUP</Text>}
        </TouchableOpacity>

        <View style={authStyles.navigationFooterLinkWrapper}>
          <Text style={{ color: colors.subtitle, fontSize: 14 }}>Already have an account? <Text style={{ color: '#00A3FF', fontWeight: 'bold' }} onPress={() => navigation.navigate('Login')}>Login</Text></Text>
        </View>
      </View>
    </ScrollView>
  );
}