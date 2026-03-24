import {
  Bell,
  Briefcase,
  Calendar,
  ChevronRight,
  Heart,
  Rocket,
  Search,
  Trophy,
  Users
} from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Dimensions, RefreshControl, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore';
import { useThemeStore } from '../../stores/themeStore';
import { getTabBarHeight } from '../../constants/layout';

const { width } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();
  const { hackathons, unreadNotificationCount, setHackathons, setNotifications } = useAppStore();
  const [refreshing, setRefreshing] = React.useState(false);
  const insets = useSafeAreaInsets();

  // Calculate the exact clearance needed
  const tabBarSpacing = getTabBarHeight(insets.bottom) + 20; // +20 for extra "breathing room"
  useEffect(() => { loadDashboardData(); }, []);

  const loadDashboardData = async () => {
    // Simulated API call logic
    setTimeout(() => {
      setHackathons([/* ... same mock data as before ... */]);
      setNotifications([/* ... same mock data as before ... */]);
    }, 800);
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  }, []);

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={['top']
        
      }
    >
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} hidden={true} />

      {/* Modern Header: Unstop Style */}
      <View className={`px-6 py-4 flex-row justify-between items-center border-b ${isDarkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-50 bg-white'}`}>
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-blue-600 rounded-xl items-center justify-center mr-3 shadow-lg shadow-blue-500/30">
            <Text className="text-white font-black text-xl">U</Text>
          </View>
          <View>
            <Text className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Good Morning,</Text>
            <Text className={`text-lg font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {user?.name?.split(' ')[0] || 'Innovator'}
            </Text>
          </View>
        </View>
        <View className="flex-row items-center gap-3">
          <TouchableOpacity 
            className={`p-2.5 rounded-full ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}
            onPress={() => navigation.navigate('Search')}
          >
            <Search size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          </TouchableOpacity>
          <TouchableOpacity
            className={`p-2.5 rounded-full ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Bell size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            {unreadNotificationCount > 0 && <View className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ paddingBottom: tabBarSpacing }}      >
        {/* Floating Stats Section */}
        <View className="px-6 py-8">
          <View className={`flex-row justify-between p-6 rounded-[32px] border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
            <StatItem icon={Rocket} value="12" label="Joined" color="#3b82f6" dark={isDarkMode} />
            <View className={`w-[1px] h-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
            <StatItem icon={Users} value="05" label="Teams" color="#8b5cf6" dark={isDarkMode} />
            <View className={`w-[1px] h-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
            <StatItem icon={Trophy} value="03" label="Wins" color="#f59e0b" dark={isDarkMode} />
          </View>
        </View>

        {/* Action Banners */}
        <View className="px-6 mb-8 flex-row gap-3">
          <TouchableOpacity className="flex-1 bg-blue-600 p-5 rounded-3xl shadow-xl shadow-blue-500/20">
            <Briefcase size={22} color="white" />
            <Text className="text-white font-black mt-3 text-base">Find Jobs</Text>
          </TouchableOpacity>
          <TouchableOpacity className={`flex-1 p-5 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
            <Trophy size={22} color="#3b82f6" />
            <Text className={`font-black mt-3 text-base ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Compete</Text>
          </TouchableOpacity>
        </View>

        {/* Featured Hackathons - Horizontal Slider */}
        <View className="mb-10">
          <View className="px-6 flex-row justify-between items-end mb-5">
            <Text className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Recommended for you</Text>
            <TouchableOpacity><Text className="text-blue-600 font-bold">See all</Text></TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pl-6">
            {hackathons.map((h, idx) => (
              <TouchableOpacity
                key={h.id}
                onPress={() => navigation.navigate('HackathonDetail', { hackathonId: h.id })}
              >
                <Animated.View
                  entering={FadeInDown.delay(idx * 150)}
                  className={`mr-4 p-5 rounded-[32px] w-[280px] border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'}`}
                >
                  <View className="flex-row justify-between items-start mb-4">
                    <View className="w-12 h-12 bg-slate-50 rounded-2xl items-center justify-center border border-slate-100">
                      <Text className="font-bold text-[10px] text-slate-400">BRAND</Text>
                    </View>
                    <TouchableOpacity><Heart size={20} color={h.isBookmarked ? "#ef4444" : "#cbd5e1"} fill={h.isBookmarked ? "#ef4444" : "transparent"} /></TouchableOpacity>
                  </View>

                  <Text numberOfLines={1} className={`text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{h.title}</Text>
                  <Text className="text-slate-500 text-sm font-medium mb-4">{h.platform}</Text>

                  <View className="flex-row items-center bg-blue-50 self-start px-2 py-1 rounded-lg mb-4">
                    <Trophy size={12} color="#2563eb" />
                    <Text className="text-blue-700 text-[11px] font-bold ml-1">${h.prize.toLocaleString()}</Text>
                  </View>

                  <View className="flex-row justify-between items-center pt-4 border-t border-slate-50">
                    <View className="flex-row items-center">
                      <Calendar size={12} color="#94a3b8" />
                      <Text className="text-slate-400 text-[11px] ml-1 font-bold">Starts March 15</Text>
                    </View>
                    <View className="bg-green-100 px-2 py-0.5 rounded-md">
                      <Text className="text-green-700 text-[10px] font-bold uppercase">Online</Text>
                    </View>
                  </View>
                </Animated.View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Activity Feed - Clean Modular List */}
        <View className="px-6 pb-12">
          <Text className={`text-xl font-black mb-5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Recent Activity</Text>
          <View className={`rounded-[32px] p-2 border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <ActivityItem icon="✓" title="Team formed for AI Challenge" time="2 hours ago" color="#22c55e" last dark={isDarkMode} />
            <ActivityItem icon="🔖" title="Bookmarked Sustainable Tech" time="1 day ago" color="#3b82f6" last dark={isDarkMode} />
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

// Sub-components for Professional Polish
const StatItem = ({ icon: Icon, value, label, color, dark }: any) => (
  <View className="items-center">
    <View style={{ backgroundColor: color + '15' }} className="w-10 h-10 rounded-full items-center justify-center mb-2">
      <Icon size={18} color={color} />
    </View>
    <Text className={`text-xl font-black ${dark ? 'text-white' : 'text-slate-900'}`}>{value}</Text>
    <Text className="text-slate-400 text-[10px] font-bold uppercase tracking-tighter">{label}</Text>
  </View>
);

const ActivityItem = ({ icon, title, time, color, dark }: any) => (
  <View className={`flex-row items-center p-4`}>
    <View style={{ backgroundColor: color + '15' }} className="w-10 h-10 rounded-2xl items-center justify-center mr-4">
      <Text className="text-lg">{icon}</Text>
    </View>
    <View className="flex-1">
      <Text className={`font-bold text-sm ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</Text>
      <Text className="text-slate-400 text-[11px] font-medium">{time}</Text>
    </View>
    <ChevronRight size={16} color="#cbd5e1" />
  </View>
);

export default HomeScreen;