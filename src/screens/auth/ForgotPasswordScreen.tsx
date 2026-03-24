import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { KeyRound, Mail, CheckCircle } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

interface ForgotPasswordScreenProps {
  onBack: () => void;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onBack }) => {
  const { isDarkMode } = useThemeStore();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setEmailSent(true);
    }, 1500);
  };

  if (emailSent) {
    return (
      <SafeAreaView
        className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
        edges={[]}
      >
        <View className="flex-1 px-6 py-8 justify-center items-center">
          <Animated.View entering={FadeInDown} className="items-center">
            {/* Success Icon */}
            <View
              className="w-24 h-24 rounded-full items-center justify-center mb-8"
              style={{ backgroundColor: '#10b98120' }}
            >
              <CheckCircle size={48} color="#10b981" />
            </View>

            {/* Title */}
            <Text
              className={`text-3xl font-black text-center mb-4 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Check Your Email
            </Text>

            {/* Description */}
            <Text
              className={`text-base text-center mb-8 px-4 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              We've sent password reset instructions to{'\n'}
              <Text className="font-bold">{email}</Text>
            </Text>

            {/* Instructions */}
            <View
              className={`p-4 rounded-2xl mb-8 ${
                isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              <Text
                className={`text-sm text-center ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Click the link in the email to reset your password. The link
                will expire in 24 hours.
              </Text>
            </View>

            {/* Back to Login Button */}
            <Button
              title="Back to Login"
              onPress={onBack}
              variant="primary"
              size="lg"
              className="w-full"
            />
          </Animated.View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-6 py-8">
          {/* Back Button */}
          <TouchableOpacity onPress={onBack} className="mb-8">
            <Text className="text-blue-600 font-bold text-base">← Back</Text>
          </TouchableOpacity>

          <Animated.View entering={FadeInDown.delay(100)} className="flex-1">
            {/* Icon */}
            <View
              className="w-24 h-24 rounded-full items-center justify-center mb-8 self-center"
              style={{ backgroundColor: '#3b82f620' }}
            >
              <KeyRound size={48} color="#3b82f6" />
            </View>

            {/* Title */}
            <Text
              className={`text-3xl font-black text-center mb-4 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Forgot Password?
            </Text>

            {/* Description */}
            <Text
              className={`text-base text-center mb-8 px-4 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              No worries! Enter your email and we'll send you a reset link.
            </Text>

            {/* Email Input */}
            <View className="mb-6">
              <Text
                className={`text-sm font-bold mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Email Address
              </Text>
              <Input
                placeholder="your.email@college.edu"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                leftIcon={<Mail size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />}
              />
            </View>

            {/* Reset Button */}
            <Button
              title="Send Reset Link"
              onPress={handleResetPassword}
              loading={loading}
              disabled={loading || !email}
              variant="primary"
              size="lg"
            />
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;
