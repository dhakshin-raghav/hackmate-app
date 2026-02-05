import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Alert,
    Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

const { width } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const LoginScreen: React.FC = () => {
    const navigation = useNavigation<NavigationProp>();
    const { isDarkMode } = useThemeStore();
    const { login, isLoading } = useAuthStore();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const validateForm = () => {
        const newErrors: { email?: string; password?: string } = {};
        if (!email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
        if (!password) newErrors.password = 'Password is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
        if (!validateForm()) return;
        try {
            await login(email, password);
        } catch (error) {
            Alert.alert('Login Error', 'Invalid credentials. Please try again.');
        }
    };

    return (
        <SafeAreaView
            className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
            edges={['top']}
        >
            {/* Visual Decoration (The "Unstop" Blob) */}
            <View
                style={{
                    position: 'absolute',
                    top: -100,
                    right: -50,
                    width: 300,
                    height: 300,
                    borderRadius: 150,
                    backgroundColor: isDarkMode ? '#1e293b' : '#f0f4ff',
                    zIndex: -1,
                }}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1 justify-center items-center"
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}
                    className="px-8 w-full"
                >
                    <View className="w-full max-w-sm">
                        {/* Logo/Brand Area */}
                        <View className="flex-row  items-center mb-10">
                            <View className="w-10 h-10 bg-blue-600 rounded-xl items-center justify-center shadow-lg shadow-blue-500/50">
                                <Text className="text-white font-bold text-xl">U</Text>
                            </View>
                            <Text className={`ml-3 text-2xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                UNSTOP<Text className="text-blue-600">.</Text>
                            </Text >
                        </View>

                        {/* Welcome Text */}
                        <View className="mb-10">
                            <Text className={`text-4xl font-bold leading-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                Welcome back,{"\n"}
                                <Text className="text-blue-600">Innovator!</Text>
                            </Text>
                            <Text className={`mt-2 text-lg ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                Login to access your hackathons and competitions.
                            </Text>
                        </View>

                        {/* Form Section */}
                        <View className="space-y-5">
                            <Input
                                label="Email Address"
                                placeholder="name@company.com"
                                value={email}
                                onChangeText={setEmail}
                                error={errors.email}
                                autoCapitalize="none"
                                containerStyle="mb-2"
                                className='mb-4'
                            />

                            <View>
                                <Input
                                    label="Password"
                                    placeholder="••••••••"
                                    secureTextEntry
                                    value={password}
                                    onChangeText={setPassword}
                                    error={errors.password}
                                    containerStyle="mb-1"
                                />
                                <TouchableOpacity
                                    onPress={() => Alert.alert('Forgot Password', 'Redirecting to reset...')}
                                    className="self-end py-2"
                                >
                                    <Text className="text-blue-600 font-semibold text-sm mb-2">Forgot Password?</Text>
                                </TouchableOpacity>
                            </View>

                            <Button
                                title="Sign In"
                                onPress={handleLogin}
                                loading={isLoading}
                                className="rounded-2xl py-4 shadow-md shadow-blue-600/20"
                                textStyle="text-lg font-bold"
                            />
                        </View>

                        {/* Divider */}
                        <View className="flex-row items-center my-10">
                            <View className={`flex-1 h-[1px] ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
                            <Text className={`mx-4 font-medium ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                                OR CONTINUE WITH
                            </Text>
                            <View className={`flex-1 h-[1px] ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
                        </View>

                        {/* Social Logins */}
                        <View className="flex-row space-x-4 mb-10 gap-4">
                            <TouchableOpacity
                                className={`flex-1 flex-row items-center justify-center py-4 rounded-2xl border ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white shadow-sm'}`}
                                onPress={() => { }}
                            >
                                <Text className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>Google</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                className={`flex-1 flex-row items-center justify-center py-4 rounded-2xl border ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white shadow-sm'}`}
                                onPress={() => { }}
                            >
                                <Text className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>LinkedIn</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Footer */}
                        <View className="flex-row justify-center pb-10">
                            <Text className={`text-base ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                                New to the platform?{' '}
                            </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                                <Text className="text-blue-600 font-bold text-base">
                                    Register Now
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default LoginScreen;