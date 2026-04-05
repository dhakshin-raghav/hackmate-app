import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { GraduationCap, LayoutGrid, Moon, Search, Sun, Trophy } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Dimensions,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, { FadeInRight, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/common/Button';
import SearchModal from '../components/common/SearchModal';
import { useThemeStore } from '../stores/themeStore';

const { width } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const LandingScreen: React.FC = () => {
    const { isDarkMode, theme, setTheme } = useThemeStore();

    const navigation = useNavigation<NavigationProp>();
    const [isSearchModalVisible, setIsSearchModalVisible] = useState(false);

    const handleLogin = () => navigation.navigate('Login' as never);
    const openSearchModal = () => setIsSearchModalVisible(true);
    const closeSearchModal = () => setIsSearchModalVisible(false);

    const categories = [
        { title: 'Learn', icon: GraduationCap, color: '#6366f1', desc: 'Courses & Skills' },
        { title: 'Practice', icon: LayoutGrid, color: '#f59e0b', desc: 'Coding Challenges' },
        { title: 'Compete', icon: Trophy, color: '#ef4444', desc: 'Hackathons' },
        { title: 'Build', icon: LayoutGrid, color: '#10b981', desc: 'Team Projects' },
    ];

    return (
        <SafeAreaView
            className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'}`}
            edges={[]}
        >
            <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} hidden={true} />

            {/* Modern Header */}
            <View className={`px-6 py-10 flex-row justify-between items-center border-b ${isDarkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-100 bg-white'}`}>
                <View className="flex-row items-center ">
                    <View className="w-8 h-8 bg-blue-600 rounded-lg items-center justify-center mr-2">
                        <Text className="text-white font-black">U</Text>
                    </View>
                    <Text className={`text-xl font-black tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        UNSTOP<Text className="text-blue-600">.</Text>
                    </Text>
                </View>
                <View className="flex-row items-center gap-4">
                    <TouchableOpacity onPress={openSearchModal}>
                        <Search size={22} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleLogin}>
                        <Text className="text-blue-600 font-bold">Login</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                        className={`p-2 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}
                    >
                        {isDarkMode ? (
                            <Sun size={20} color="#F59E0B" />
                        ) : (
                            <Moon size={20} color="#6366F1" />
                        )}
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} className="flex-1">

                {/* Hero Section - Bold & Clean */}
                <View className="px-6 py-10">
                    <Animated.View entering={FadeInUp.duration(600)}>
                        <Text className={`text-4xl font-black leading-[44px] ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Connecting{"\n"}
                            <Text className="text-blue-600">Talent </Text>
                            with{"\n"}Opportunities.
                        </Text>
                        <Text className={`mt-4 text-lg ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Explore opportunities from across the globe to learn, showcase, and get hired.
                        </Text>
                    </Animated.View>

                    <View className="flex-row gap-3 mt-8">
                        <Button
                            title="Create Account"
                            onPress={() => { navigation.navigate('Register') }}
                            className="flex-1 rounded-xl h-14"
                        />
                        <Button
                            title="Sign In"
                            onPress={() => { navigation.navigate('Login') }}
                            variant="outline"
                            className="flex-1 rounded-xl h-14"
                        />
                    </View>
                </View>

                {/* Categories Grid - The "Unstop" Layout */}
                <View className="px-6 py-4">
                    <Text className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Explore Unstop
                    </Text>
                    <View className="flex-row flex-wrap justify-between gap-y-4">
                        {categories.map((item, idx) => (
                            <Animated.View
                                key={idx}
                                entering={FadeInUp.delay(idx * 100)}
                                style={{ width: (width - 60) / 2 }}
                                className={`p-5 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}
                            >
                                <View
                                    style={{ backgroundColor: item.color + '15' }}
                                    className="w-12 h-12 rounded-2xl items-center justify-center mb-4"
                                >
                                    <item.icon size={24} color={item.color} />
                                </View>
                                <Text className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    {item.title}
                                </Text>
                                <Text className={`text-sm mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                    {item.desc}
                                </Text>
                            </Animated.View>
                        ))}
                    </View>
                </View>

                {/* Featured Section */}
                <View className="mt-8 mb-12">
                    <View className="px-6 flex-row justify-between items-center mb-4">
                        <Text className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Open Hackathons
                        </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text className="text-blue-600 font-semibold">View All</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pl-6">
                        {[1, 2].map((_, i) => (
                            <Animated.View
                                entering={FadeInRight.delay(400)}
                                key={i}
                                className={`mr-4 p-4 rounded-3xl w-72 border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}
                            >
                                <View className="h-32 bg-slate-200 rounded-2xl mb-4 overflow-hidden">
                                    <View className="absolute top-2 right-2 bg-green-500 px-2 py-1 rounded-md">
                                        <Text className="text-[10px] text-white font-bold">OPEN</Text>
                                    </View>
                                </View>
                                <Text className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    Global AI Innovation Challenge 2026
                                </Text>
                                <View className="flex-row items-center mt-3">
                                    <View className="w-6 h-6 rounded-full bg-slate-300 mr-2" />
                                    <Text className="text-slate-500 text-sm">Organized by Google</Text>
                                </View>
                                <View className="mt-4 pt-4 border-t border-slate-100 flex-row justify-between">
                                    <Text className="font-bold text-blue-600">$50,000 Prizes</Text>
                                    <Text className="text-slate-400">12d left</Text>
                                </View>
                            </Animated.View>
                        ))}
                    </ScrollView>
                </View>

            </ScrollView>

            {/* Search Modal */}
            <SearchModal
                visible={isSearchModalVisible}
                onClose={closeSearchModal}
            />
        </SafeAreaView>
    );
};

export default LandingScreen;