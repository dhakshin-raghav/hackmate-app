import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Mail, CheckCircle } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

interface EmailVerificationScreenProps {
  email: string;
  onVerificationComplete: () => void;
  onBackToLogin: () => void;
}

const EmailVerificationScreen: React.FC<EmailVerificationScreenProps> = ({
  email,
  onVerificationComplete,
  onBackToLogin,
}) => {
  const { isDarkMode } = useThemeStore();
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleVerify = async () => {
    if (!verificationCode || verificationCode.length < 6) {
      Alert.alert('Invalid Code', 'Please enter a valid 6-digit code');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'Email verified successfully!', [
        { text: 'OK', onPress: onVerificationComplete },
      ]);
    }, 1500);
  };

  const handleResend = async () => {
    if (!canResend) return;

    setCanResend(false);
    setResendTimer(60);
    // Simulate API call
    Alert.alert('Code Resent', 'A new verification code has been sent to your email.');
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      <View className="flex-1 px-6 py-8">
        {/* Back Button */}
        <TouchableOpacity onPress={onBackToLogin} className="mb-8">
          <Text className="text-blue-600 font-bold text-base">← Back to Login</Text>
        </TouchableOpacity>

        <Animated.View entering={FadeInDown.delay(100)} className="flex-1">
          {/* Icon */}
          <View
            className="w-24 h-24 rounded-full items-center justify-center mb-8 self-center"
            style={{ backgroundColor: '#3b82f620' }}
          >
            <Mail size={48} color="#3b82f6" />
          </View>

          {/* Title */}
          <Text
            className={`text-3xl font-black text-center mb-4 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Verify Your Email
          </Text>

          {/* Description */}
          <Text
            className={`text-base text-center mb-8 px-4 ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            We've sent a 6-digit verification code to{'\n'}
            <Text className="font-bold">{email}</Text>
          </Text>

          {/* Input */}
          <View className="mb-6">
            <Input
              placeholder="Enter 6-digit code"
              value={verificationCode}
              onChangeText={setVerificationCode}
              keyboardType="number-pad"
              maxLength={6}
              autoFocus
              textAlign="center"
              className="text-2xl font-bold tracking-widest"
            />
          </View>

          {/* Verify Button */}
          <Button
            title="Verify Email"
            onPress={handleVerify}
            loading={loading}
            disabled={loading || verificationCode.length < 6}
            variant="primary"
            size="lg"
            className="mb-6"
          />

          {/* Resend Section */}
          <View className="items-center">
            <Text
              className={`text-sm mb-2 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Didn't receive the code?
            </Text>
            {canResend ? (
              <TouchableOpacity onPress={handleResend}>
                <Text className="text-blue-600 font-bold text-base">
                  Resend Code
                </Text>
              </TouchableOpacity>
            ) : (
              <Text
                className={`text-sm ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Resend in {resendTimer}s
              </Text>
            )}
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

export default EmailVerificationScreen;
