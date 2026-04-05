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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useAuthStore } from '../../stores/authStore';
import { useThemeStore } from '../../stores/themeStore';
import { useToastStore } from '../../stores/toastStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

type Props = NativeStackScreenProps<RootStackParamList, 'EmailVerification'>;

const EmailVerificationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { email } = route.params;
  const { isDarkMode } = useThemeStore();
  const { verifyRegisterOtp, sendRegisterOtp, isLoading } = useAuthStore();
  const { push } = useToastStore();

  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const onVerify = async () => {
    if (otp.length < 6) {
      push({ type: 'error', title: 'Invalid OTP', description: 'Please enter a 6 digit OTP.' });
      return;
    }

    if (password.length < 8) {
      push({ type: 'error', title: 'Weak password', description: 'Password must be at least 8 characters.' });
      return;
    }

    if (password !== confirmPassword) {
      push({ type: 'error', title: 'Password mismatch', description: 'Passwords do not match.' });
      return;
    }

    try {
      await verifyRegisterOtp({
        email,
        otp,
        password,
        confirmPassword,
      });
      push({ type: 'success', title: 'Account verified', description: 'You are now signed in.' });
    } catch (error) {
      push({ type: 'error', title: 'Verification failed', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  const onResend = async () => {
    try {
      await sendRegisterOtp(email);
      push({ type: 'info', title: 'OTP resent', description: 'A new code has been sent to your email.' });
    } catch (error) {
      push({ type: 'error', title: 'Could not resend OTP', description: error instanceof Error ? error.message : 'Try again later' });
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-[#f8fbff]'}`} edges={[]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
          <View className="flex-1 justify-center">
            <Text className={`text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Verify Email
            </Text>
            <Text className={`mt-2 text-base ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Enter OTP sent to {email}
            </Text>

            <View className="mt-8">
              <Input
                label="OTP"
                placeholder="123456"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={setOtp}
                className="mb-4"
              />
              <Input
                label="Password"
                placeholder="Create password"
                type="password"
                value={password}
                onChangeText={setPassword}
                className="mb-4"
              />
              <Input
                label="Confirm Password"
                placeholder="Re-enter password"
                type="password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />

              <Button
                title="Verify and Continue"
                onPress={onVerify}
                loading={isLoading}
                className="mt-6 rounded-2xl h-14"
              />

              <TouchableOpacity onPress={onResend} className="self-center mt-5">
                <Text className="text-blue-600 font-bold">Resend OTP</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => navigation.navigate('Login')} className="self-center mt-8">
              <Text className={`${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Back to <Text className="text-blue-600 font-bold">Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EmailVerificationScreen;
