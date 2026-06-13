import React, { createContext, useContext, useState, useEffect } from 'react';
import { themeColors } from '../styles/globalColors';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeContextType {
  themeMode: 'light' | 'dark';
  isDarkMode: boolean;
  toggleTheme: () => void;
  colors: typeof themeColors.dark;
  themeColors: typeof themeColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    // Load persisted theme preference on startup
    AsyncStorage.getItem('themeMode').then(stored => {
      if (stored === 'light' || stored === 'dark') setThemeMode(stored);
    });
  }, []);

  const toggleTheme = async () => {
    const nextMode = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextMode);
    await AsyncStorage.setItem('themeMode', nextMode);
  };

  const isDarkMode = themeMode === 'dark';
  const colors = isDarkMode ? themeColors.dark : themeColors.light;

  return (
    <ThemeContext.Provider value={{ themeMode, isDarkMode, toggleTheme, colors, themeColors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}