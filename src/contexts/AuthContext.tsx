import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (userData: Partial<User> & { password: string }) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.log('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {\n      // Simulate API call\n      await new Promise(resolve => setTimeout(resolve, 1000));\n      \n      // Mock user data\n      const mockUser: User = {\n        id: '1',\n        name: 'John Doe',\n        email,\n        college: 'MIT',\n        graduationYear: 2025,\n        major: 'Computer Science',\n        avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=2563eb&color=fff',\n        bio: 'Passionate about AI and Web Development',\n        skills: ['React', 'TypeScript', 'Python', 'AI/ML'],\n        githubUrl: 'https://github.com/johndoe',\n        linkedinUrl: 'https://linkedin.com/in/johndoe'\n      };\n      \n      setUser(mockUser);\n      await AsyncStorage.setItem('user', JSON.stringify(mockUser));\n    } catch (error) {\n      throw new Error('Login failed');\n    } finally {\n      setIsLoading(false);\n    }\n  };\n\n  const register = async (userData: Partial<User> & { password: string }) => {\n    setIsLoading(true);\n    try {\n      // Simulate API call\n      await new Promise(resolve => setTimeout(resolve, 1000));\n      \n      const newUser: User = {\n        id: Date.now().toString(),\n        name: userData.name || '',\n        email: userData.email || '',\n        college: userData.college || '',\n        graduationYear: userData.graduationYear || new Date().getFullYear() + 4,\n        major: userData.major || '',\n        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name || '')}&background=2563eb&color=fff`,\n        bio: userData.bio || '',\n        skills: userData.skills || [],\n        githubUrl: userData.githubUrl,\n        linkedinUrl: userData.linkedinUrl\n      };\n      \n      setUser(newUser);\n      await AsyncStorage.setItem('user', JSON.stringify(newUser));\n    } catch (error) {\n      throw new Error('Registration failed');\n    } finally {\n      setIsLoading(false);\n    }\n  };\n\n  const logout = async () => {\n    try {\n      setUser(null);\n      await AsyncStorage.removeItem('user');\n    } catch (error) {\n      console.log('Error during logout:', error);\n    }\n  };\n\n  const updateProfile = async (updates: Partial<User>) => {\n    if (!user) return;\n    \n    const updatedUser = { ...user, ...updates };\n    setUser(updatedUser);\n    await AsyncStorage.setItem('user', JSON.stringify(updatedUser));\n  };\n\n  return (\n    <AuthContext.Provider value={{\n      user,\n      isAuthenticated: !!user,\n      login,\n      logout,\n      register,\n      updateProfile,\n      isLoading\n    }}>\n      {children}\n    </AuthContext.Provider>\n  );\n};