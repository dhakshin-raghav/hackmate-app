import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { useToastStore } from '../../stores/toastStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const { login, isLoading } = useAuthStore();
  const { push } = useToastStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      push({ type: 'error', title: 'Missing details', description: 'Please enter email and password.' });
      return;
    }

    try {
      await login(email.trim().toLowerCase(), password);
      push({ type: 'success', title: 'Signed in', description: 'Welcome back to HackMate.' });
    } catch (error) {
      push({ type: 'error', title: 'Login failed', description: error instanceof Error ? error.message : 'Unable to login' });
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-[#f3f7ff]'}`} edges={[]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
          <View className="flex-1 justify-center">
            <Text className={`text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Welcome Back
            </Text>
            <Text className={`mt-2 text-base ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Login to continue building with your team.
            </Text>

            <View className="mt-10">
              <Input
                label="Email"
                placeholder="you@example.com"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                className="mb-4"
              />
              <Input
                label="Password"
                placeholder="Your password"
                type="password"
                value={password}
                onChangeText={setPassword}
              />

              <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')} className="self-end mt-3">
                <Text className="text-blue-600 font-bold">Forgot password?</Text>
              </TouchableOpacity>

              <Button
                title="Sign In"
                onPress={handleLogin}
                loading={isLoading}
                className="mt-6 rounded-2xl h-14"
              />
            </View>

            <TouchableOpacity onPress={() => navigation.navigate('Register')} className="mt-8 self-center">
              <Text className={`${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                New here? <Text className="text-blue-600 font-bold">Create account</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
