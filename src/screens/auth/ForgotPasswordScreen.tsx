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
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { useToastStore } from '../../stores/toastStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const { sendForgotPasswordOtp, verifyForgotPasswordOtp, isLoading } = useAuthStore();
  const { push } = useToastStore();

  const [step, setStep] = useState<'email' | 'verify'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const onSendOtp = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      push({ type: 'error', title: 'Invalid email', description: 'Please enter a valid email address.' });
      return;
    }

    try {
      await sendForgotPasswordOtp(email.trim().toLowerCase());
      setStep('verify');
      push({ type: 'success', title: 'OTP sent', description: 'Check your email for the reset code.' });
    } catch (error) {
      push({ type: 'error', title: 'Could not send OTP', description: error instanceof Error ? error.message : 'Try again later' });
    }
  };

  const onReset = async () => {
    if (otp.length < 6) {
      push({ type: 'error', title: 'Invalid OTP', description: 'Please enter a 6 digit OTP.' });
      return;
    }

    if (newPassword.length < 8) {
      push({ type: 'error', title: 'Weak password', description: 'Password must be at least 8 characters.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      push({ type: 'error', title: 'Password mismatch', description: 'Passwords do not match.' });
      return;
    }

    try {
      await verifyForgotPasswordOtp({
        email: email.trim().toLowerCase(),
        otp,
        newPassword,
        confirmPassword,
      });
      push({ type: 'success', title: 'Password updated', description: 'Login with your new password.' });
      navigation.navigate('Login');
    } catch (error) {
      push({ type: 'error', title: 'Reset failed', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-[#f8fbff]'}`} edges={[]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
          <View className="flex-1 justify-center">
            <Text className={`text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Forgot Password
            </Text>
            <Text className={`mt-2 text-base ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {step === 'email'
                ? 'Request an OTP to reset your password.'
                : 'Verify OTP and set your new password.'}
            </Text>

            {step === 'email' ? (
              <View className="mt-8">
                <Input
                  label="Email"
                  placeholder="you@example.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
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
            ) : (
              <View className="mt-8">
                <Input
                  label="OTP"
                  placeholder="123456"
                  keyboardType="number-pad"
                  value={otp}
                  onChangeText={setOtp}
                  maxLength={6}
                  className="mb-4"
                />
                <Input
                  label="New Password"
                  placeholder="At least 8 characters"
                  type="password"
                  value={newPassword}
                  onChangeText={setNewPassword}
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
                  title="Reset Password"
                  onPress={onReset}
                  loading={isLoading}
                  className="mt-6 rounded-2xl h-14"
                />
              </View>
            )}

            <TouchableOpacity onPress={() => navigation.goBack()} className="self-center mt-8">
              <Text className="text-blue-600 font-bold">Back</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;
