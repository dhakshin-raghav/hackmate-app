import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Linking,
    Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
    MapPin,
    Calendar,
    Trophy,
    Users,
    Heart,
    Share2,
    Clock,
    CheckCircle,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { useAppStore } from '../../stores/appStore';
import { Button } from '../../components/common/Button';

interface HackathonDetailScreenProps {
    route: { params: { hackathonId: string } };
    navigation: any;
}

const HackathonDetailScreen: React.FC<HackathonDetailScreenProps> = ({
    route,
    navigation,
}) => {
    const { hackathonId } = route.params;
    const { isDarkMode } = useThemeStore();
    const { hackathons, toggleBookmark } = useAppStore();
    const [activeTab, setActiveTab] = useState<
        'overview' | 'schedule' | 'prizes' | 'sponsors'
    >('overview');

    const hackathon = hackathons.find((h) => h.id === hackathonId);

    if (!hackathon) {
        return (
            <SafeAreaView
                className={`flex-1 items-center justify-center ${isDarkMode ? 'bg-slate-950' : 'bg-white'
                    }`}
            >
                <Text className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                    Hackathon not found
                </Text>
            </SafeAreaView>
        );
    }

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Check out ${hackathon.title}! Prize: $${hackathon.prize.toLocaleString()}`,
            });
        } catch (error) {
            console.error(error);
        }
    };

    const handleRegister = () => {
        if (hackathon.externalUrl) {
            Linking.openURL(hackathon.externalUrl);
        }
    };

    const renderOverview = () => (
        <Animated.View entering={FadeInDown} className="px-6 pb-6">
            {/* Description */}
            <View className="mb-6">
                <Text
                    className={`text-base leading-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                >
                    {hackathon.description}
                </Text>
            </View>

            {/* Themes */}
            {hackathon.themes && hackathon.themes.length > 0 && (
            <View className="mb-6">
                <Text
                    className={`text-lg font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}
                >
                    Themes
                </Text>
                <View className="flex-row flex-wrap gap-2">
                    {hackathon.themes.map((theme, index) => (
                        <View
                            key={index}
                            className={`px-4 py-2 rounded-full ${isDarkMode ? 'bg-blue-600/20' : 'bg-blue-50'
                                }`}
                        >
                            <Text
                                className={`text-sm font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'
                                    }`}
                            >
                                {theme}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>
            )}

            {/* Eligibility */}
            {hackathon.eligibility && hackathon.eligibility.length > 0 && (
            <View className="mb-6">
                <Text
                    className={`text-lg font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}
                >
                    Eligibility
                </Text>
                <View className="flex-row flex-wrap gap-2">
                    {hackathon.eligibility.map((item, index) => (
                        <View key={index} className="flex-row items-center">
                            <CheckCircle size={16} color="#10b981" />
                            <Text
                                className={`ml-2 text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-700'
                                    }`}
                            >
                                {item}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>
            )}

            {/* Platform Info */}
            <View
                className={`p-4 rounded-2xl ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
                    }`}
            >
                <Text
                    className={`text-sm font-bold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                >
                    Organized by
                </Text>
                <Text
                    className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}
                >
                    {hackathon.platform}
                </Text>
            </View>
        </Animated.View>
    );

    const renderSchedule = () => (
        <Animated.View entering={FadeInDown} className="px-6 pb-6">
            {hackathon.schedule && hackathon.schedule.length > 0 ? (
                hackathon.schedule.map((item, index) => (
                    <View
                        key={index}
                        className={`mb-4 p-4 rounded-2xl ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
                            }`}
                    >
                        <View className="flex-row items-center mb-2">
                            <Clock size={16} color="#3b82f6" />
                            <Text
                                className={`ml-2 text-sm font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'
                                    }`}
                            >
                                {item.time}
                            </Text>
                        </View>
                        <Text
                            className={`text-lg font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'
                                }`}
                        >
                            {item.event}
                        </Text>
                        {item.description && (
                            <Text
                                className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'
                                    }`}
                            >
                                {item.description}
                            </Text>
                        )}
                    </View>
                ))
            ) : (
                <View className="py-12 items-center">
                    <Text
                        className={`text-base ${isDarkMode ? 'text-slate-500' : 'text-slate-400'
                            }`}
                    >
                        Schedule details coming soon
                    </Text>
                </View>
            )}
        </Animated.View>
    );

    const renderPrizes = () => (
        <Animated.View entering={FadeInDown} className="px-6 pb-6">
            <View
                className={`p-6 rounded-3xl mb-4 ${isDarkMode ? 'bg-gradient-to-br from-yellow-600/20 to-orange-600/20' : 'bg-yellow-50'
                    }`}
            >
                <Trophy size={32} color="#f59e0b" />
                <Text
                    className={`text-2xl font-black mt-4 mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}
                >
                    ${hackathon.prize.toLocaleString()}
                </Text>
                <Text
                    className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}
                >
                    Total Prize Pool
                </Text>
            </View>

            <Text
                className={`text-sm text-center ${isDarkMode ? 'text-slate-500' : 'text-slate-400'
                    }`}
            >
                Prize breakdown will be available on the official platform
            </Text>
        </Animated.View>
    );

    const renderSponsors = () => (
        <Animated.View entering={FadeInDown} className="px-6 pb-6">
            <View className="py-12 items-center">
                <Text
                    className={`text-base ${isDarkMode ? 'text-slate-500' : 'text-slate-400'
                        }`}
                >
                    Sponsor information coming soon
                </Text>
            </View>
        </Animated.View>
    );

    return (
        <SafeAreaView
            className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
            edges={['top']}
        >
            {/* Header */}
            <View className="px-6 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text className="text-blue-600 font-bold text-base">← Back</Text>
                </TouchableOpacity>
                <View className="flex-row gap-3">
                    <TouchableOpacity onPress={handleShare}>
                        <Share2 size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleBookmark(hackathonId)}>
                        <Heart
                            size={24}
                            color={hackathon.isBookmarked ? '#ef4444' : isDarkMode ? '#94a3b8' : '#64748b'}
                            fill={hackathon.isBookmarked ? '#ef4444' : 'none'}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero Section */}
                <View className="px-6 mb-6">
                    <View
                        className="bg-gradient-to-br from-blue-600 to-purple-600 p-6 rounded-[32px] overflow-hidden"
                        style={{ backgroundColor: '#3b82f6' }}
                    >
                        <View className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />

                        {/* Platform Badge */}
                        <View className="flex-row items-center bg-white/20 self-start px-3 py-1.5 rounded-full mb-4">
                            <Text className="text-white font-bold text-xs">
                                {hackathon.platform}
                            </Text>
                        </View>

                        {/* Title */}
                        <Text className="text-white text-3xl font-black mb-2">
                            {hackathon.title}
                        </Text>

                        {/* Status Badge */}
                        <View
                            className={`self-start px-3 py-1 rounded-full ${hackathon.status === 'Live'
                                    ? 'bg-green-500'
                                    : hackathon.status === 'Upcoming'
                                        ? 'bg-blue-500'
                                        : 'bg-slate-500'
                                }`}
                        >
                            <Text className="text-white text-xs font-bold">
                                {hackathon.status}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Key Info Cards */}
                <View className="px-6 mb-6 flex-row flex-wrap">
                    <InfoCard
                        icon={Trophy}
                        label="Prize"
                        value={`$${hackathon.prize.toLocaleString()}`}
                        isDarkMode={isDarkMode}
                    />
                    <InfoCard
                        icon={Calendar}
                        label="Duration"
                        value={new Date(hackathon.startDate).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                        })}
                        isDarkMode={isDarkMode}
                    />
                    <InfoCard
                        icon={MapPin}
                        label="Location"
                        value={hackathon.location}
                        isDarkMode={isDarkMode}
                    />
                    <InfoCard
                        icon={Users}
                        label="Team Size"
                        value="1-4"
                        isDarkMode={isDarkMode}
                    />
                </View>

                {/* Tabs */}
                <View className="px-6 mb-4">
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View className="flex-row gap-3">
                            {(['overview', 'schedule', 'prizes', 'sponsors'] as const).map(
                                (tab) => (
                                    <TouchableOpacity
                                        key={tab}
                                        onPress={() => setActiveTab(tab)}
                                        className={`px-6 py-2.5 rounded-full ${activeTab === tab
                                                ? 'bg-blue-600'
                                                : isDarkMode
                                                    ? 'bg-slate-900'
                                                    : 'bg-slate-100'
                                            }`}
                                    >
                                        <Text
                                            className={`font-bold text-sm capitalize ${activeTab === tab
                                                    ? 'text-white'
                                                    : isDarkMode
                                                        ? 'text-slate-400'
                                                        : 'text-slate-600'
                                                }`}
                                        >
                                            {tab}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            )}
                        </View>
                    </ScrollView>
                </View>

                {/* Tab Content */}
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'schedule' && renderSchedule()}
                {activeTab === 'prizes' && renderPrizes()}
                {activeTab === 'sponsors' && renderSponsors()}

                {/* Bottom padding for button */}
                <View className="h-32" />
            </ScrollView>

            {/* Bottom Action Bar */}
            <View
                className={`absolute bottom-0 left-0 right-0 px-6 py-4 border-t ${isDarkMode
                        ? 'bg-slate-950 border-slate-800'
                        : 'bg-white border-slate-100'
                    }`}
            >
                <Button
                    title="Register on Platform"
                    onPress={handleRegister}
                    variant="primary"
                    size="lg"
                />
            </View>
        </SafeAreaView>
    );
};

const InfoCard: React.FC<{
    icon: any;
    label: string;
    value: string;
    isDarkMode: boolean;
}> = ({ icon: Icon, label, value, isDarkMode }) => (
    <View
        className={`w-[48%] mr-[2%] mb-3 p-4 rounded-2xl ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
            }`}
    >
        <Icon size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
        <Text
            className={`text-xl font-bold mt-2 mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
        >
            {value}
        </Text>
        <Text
            className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}
        >
            {label}
        </Text>
    </View>
);

export default HackathonDetailScreen;
