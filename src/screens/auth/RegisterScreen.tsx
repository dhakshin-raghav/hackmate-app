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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { useToastStore } from '../../stores/toastStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const { sendRegisterOtp, isLoading } = useAuthStore();
  const { push } = useToastStore();
  const [email, setEmail] = useState('');

  const onSendOtp = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      push({ type: 'error', title: 'Invalid email', description: 'Please enter a valid email address.' });
      return;
    }

    try {
      const result = await sendRegisterOtp(normalizedEmail);
      push({ type: 'success', title: 'OTP sent', description: `Check your email. Retry in ${result.waitSeconds}s.` });
      navigation.navigate('EmailVerification', { email: normalizedEmail });
    } catch (error) {
      push({ type: 'error', title: 'Could not send OTP', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-[#f8fbff]'}`} edges={[]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
          <View className="flex-1 justify-center">
            <Text className={`text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Create Account
            </Text>
            <Text className={`mt-2 text-base ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Start with email verification. We will send a secure OTP code.
            </Text>

            <View className="mt-10">
              <Input
                label="Email"
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />

              <Button
                title="Send OTP"
                onPress={onSendOtp}
                loading={isLoading}
                className="mt-6 rounded-2xl h-14"
              />
            </View>

            <TouchableOpacity onPress={() => navigation.navigate('Login')} className="mt-8 self-center">
              <Text className={`${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Already have an account? <Text className="text-blue-600 font-bold">Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;
