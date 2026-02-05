import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (userData: Partial<User> & { password: string }) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  setLoading: (loading: boolean) => void;
  loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,

      setLoading: (loading) => set({ isLoading: loading }),

      loadUser: async () => {
        try {
          const savedUser = await AsyncStorage.getItem('user');
          if (savedUser) {
            const user = JSON.parse(savedUser);
            set({ user, isAuthenticated: true });
          }
        } catch (error) {
          console.log('Error loading user:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Mock user data
          const mockUser: User = {
            id: '1',
            name: 'John Doe',
            email,
            college: 'MIT',
            graduationYear: 2025,
            major: 'Computer Science',
            avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=2563eb&color=fff',
            bio: 'Passionate about AI and Web Development',
            skills: ['React', 'TypeScript', 'Python', 'AI/ML'],
            githubUrl: 'https://github.com/johndoe',
            linkedinUrl: 'https://linkedin.com/in/johndoe'
          };
          
          set({ user: mockUser, isAuthenticated: true });
          await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        } catch (error) {
          throw new Error('Login failed');
        } finally {
          set({ isLoading: false });
        }
      },

      register: async (userData: Partial<User> & { password: string }) => {
        set({ isLoading: true });
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const newUser: User = {
            id: Date.now().toString(),
            name: userData.name || '',
            email: userData.email || '',
            college: userData.college || '',
            graduationYear: userData.graduationYear || new Date().getFullYear() + 4,
            major: userData.major || '',
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name || '')}&background=2563eb&color=fff`,
            bio: userData.bio || '',
            skills: userData.skills || [],
            githubUrl: userData.githubUrl,
            linkedinUrl: userData.linkedinUrl
          };
          
          set({ user: newUser, isAuthenticated: true });
          await AsyncStorage.setItem('user', JSON.stringify(newUser));
        } catch (error) {
          throw new Error('Registration failed');
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          set({ user: null, isAuthenticated: false });
          await AsyncStorage.removeItem('user');
        } catch (error) {
          console.log('Error during logout:', error);
        }
      },

      updateProfile: async (updates: Partial<User>) => {
        const { user } = get();
        if (!user) return;
        
        const updatedUser = { ...user, ...updates };
        set({ user: updatedUser });
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);