import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const RegisterScreen: React.FC = () => {
    const navigation = useNavigation<NavigationProp>();
    const { isDarkMode } = useThemeStore();
    const { register, isLoading } = useAuthStore();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        college: '',
        major: '',
        graduationYear: '',
        password: '',
        confirmPassword: '',
    });

    const updateFormData = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const validateForm = () => {
        // Add basic validation
        if (!formData.name || !formData.email || !formData.college || !formData.major || !formData.graduationYear || !formData.password) {
            Alert.alert('Validation Error', 'Please fill in all required fields.');
            return false;
        }
        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            Alert.alert('Validation Error', 'Please enter a valid email address.');
            return false;
        }
        return true;
    };

    const handleRegister = async () => {
        if (!validateForm()) return;

        try {
            await register({
                name: formData.name,
                email: formData.email,
                college: formData.college,
                major: formData.major,
                graduationYear: Number(formData.graduationYear),
                password: formData.password,
                skills: [],
            });
            // Navigate to email verification
            navigation.navigate('EmailVerification', { email: formData.email });
        } catch (error) {
            Alert.alert('Registration Error', 'Something went wrong. Please try again.');
        }
    };
    return (
        <SafeAreaView
            className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
            edges={[]}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                {/* TOP NAVIGATION BAR */}
                <View className="px-6 py-4 flex-row items-center justify-between">
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        className={`w-10 h-10 items-center justify-center rounded-full ${isDarkMode ? 'bg-slate-900' : 'bg-slate-100'}`}
                    >
                        {/* Using a simple Unicode arrow or you can use an Icon library */}
                        <Text className={`text-xl ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>←</Text>
                    </TouchableOpacity>

                    <View className="bg-blue-100 px-3 py-1 rounded-full">
                        <Text className="text-blue-600 font-bold text-xs">STEP 1 OF 1</Text>
                    </View>
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1 }}
                    className="px-8"
                >
                    {/* HEADER SECTION */}
                    <View className="mt-4 mb-8">
                        <Text className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Create <Text className="text-blue-600">Account</Text>
                        </Text>
                        <Text className={`mt-2 text-base font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Start your journey to the big leagues.
                        </Text>
                    </View>

                    {/* FORM SECTIONS */}
                    <View className="space-y-6">

                        {/* Section: Basic Info */}
                        <View>
                            <Text className="text-[10px] font-bold uppercase tracking-[2px] text-blue-600 mb-4">
                                Personal Details
                            </Text>
                            <View className="space-y-4">
                                <Input
                                    label="Full Name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    className='mb-2'
                                    onChangeText={(v) => updateFormData('name', v)}
                                />
                                <Input
                                    label="Email Address"
                                    placeholder="name@university.edu"
                                    className='mb-4'
                                    value={formData.email}
                                    onChangeText={(v) => updateFormData('email', v)}
                                    autoCapitalize="none"
                                />
                            </View>
                        </View>

                        {/* Section: Academic Info - Split Row Fix */}
                        <View>
                            <Text className="text-[10px] font-bold uppercase tracking-[2px] text-blue-600 mb-2">
                                Academic Details
                            </Text>
                            <View className="space-y-4">
                                <Input
                                    label="College / University"
                                    placeholder="Search your college"
                                    value={formData.college}
                                    className='mb-2'
                                    onChangeText={(v) => updateFormData('college', v)}
                                />

                                {/* Properly aligned Row for Major and Year */}
                                <View className="flex-row justify-between w-full">
                                    <View style={{ width: '58%' }}>
                                        <Input
                                            label="Major"
                                            placeholder="e.g. CS"
                                            value={formData.major}
                                            onChangeText={(v) => updateFormData('major', v)}
                                            className='mb-2'
                                        />
                                    </View>
                                    <View style={{ width: '38%' }}>
                                        <Input
                                            label="Grad Year"
                                            placeholder="2026"
                                            keyboardType="numeric"
                                            value={formData.graduationYear}
                                            onChangeText={(v) => updateFormData('graduationYear', v)}
                                            className='mb-2'
                                        />
                                    </View>
                                </View>
                            </View>
                        </View>

                        {/* Section: Security */}
                        <View className="pb-10">
                            <Text className="text-[10px] font-bold uppercase tracking-[2px] text-blue-600 mb-2">
                                Security
                            </Text>
                            <View className="space-y-4">
                                <Input
                                    label="Password"
                                    placeholder="••••••••"
                                    secureTextEntry
                                    value={formData.password}
                                    onChangeText={(v) => updateFormData('password', v)}
                                    className='mb-2'
                                />

                                <Button
                                    title="Create Account"
                                    onPress={handleRegister}
                                    loading={isLoading}
                                    className="rounded-xl py-4 mt-4 shadow-lg shadow-blue-500/30"
                                    textStyle="text-lg font-bold"
                                />
                            </View>
                        </View>
                    </View>

                    {/* FOOTER */}
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Login')}
                        className="pb-12 items-center"
                    >
                        <Text className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Already have an account? <Text className="text-blue-600 font-bold">Sign In</Text>
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default RegisterScreen;