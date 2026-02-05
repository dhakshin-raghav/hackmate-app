import React from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';

interface ThemeStore {
  theme: 'light' | 'dark' | 'system';
  isDarkMode: boolean;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  updateDarkMode: (systemColorScheme: string | null | undefined) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: 'system',
      isDarkMode: false,
      setTheme: (theme) => {
        set({ theme });
        const { updateDarkMode } = get();
        // We'll need to update dark mode based on system if theme is 'system'
        if (theme === 'system') {
          // This will be called from component with actual system color scheme
          updateDarkMode(null);
        } else {
          set({ isDarkMode: theme === 'dark' });
        }
      },
      updateDarkMode: (systemColorScheme) => {
        const { theme } = get();
        if (theme === 'system') {
          set({ isDarkMode: systemColorScheme === 'dark' });
        }
      },
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Hook to sync with system color scheme
export const useThemeSync = () => {
  const systemColorScheme = useColorScheme();
  const { updateDarkMode } = useThemeStore();
  
  React.useEffect(() => {
    updateDarkMode(systemColorScheme);
  }, [systemColorScheme, updateDarkMode]);
};