import React, { useCallback, useEffect, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { hackathonsApi } from '../../services/hackathonsApi';
import { profileApi } from '../../services/profileApi';
import { HackathonCard } from '../../types/api';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();

  const [refreshing, setRefreshing] = useState(false);
  const [hackathons, setHackathons] = useState<HackathonCard[]>([]);
  const [stats, setStats] = useState<Record<string, unknown>>({});

  const loadData = useCallback(async () => {
    const [hackathonFeed, profileStats] = await Promise.all([
      hackathonsApi.list({ page: 1, unstopPerPage: 8, devpostPerPage: 4 }),
      profileApi.stats().catch(() => ({})),
    ]);

    setHackathons(hackathonFeed.items.slice(0, 6));
    setStats(profileStats);
  }, []);

  useEffect(() => {
    loadData().catch(() => undefined);
  }, [loadData]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await loadData();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ paddingBottom: 110 }}
      >
        <View className="px-6 pt-2 pb-1 flex-row items-center justify-between">
          <View>
            <Text className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'short',
                day: 'numeric',
              })}
            </Text>
            <Text className={`text-sm font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              HackMate App
            </Text>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={() => navigation.navigate('Bookmarks')}
              className={`rounded-full px-3 py-2 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
            >
              <Text className="text-blue-600 font-bold text-xs uppercase">Saved</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Profile', { userId: user?._id || user?.id || '' })}
              className="rounded-full bg-blue-600 px-3 py-2"
            >
              <Text className="text-white font-bold text-xs uppercase">Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Animated.View entering={FadeInDown.duration(300)} className="px-6 pt-4">
          <Text className={`text-xs font-bold uppercase tracking-[2.5px] ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
            Command Center
          </Text>
          <Text className={`mt-2 text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Hi {user?.name?.split(' ')[0] || 'Builder'}
          </Text>
          <Text className={`mt-2 text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Track your momentum, discover opportunities, and keep your team moving.
          </Text>

          <View className={`mt-5 rounded-[28px] border px-5 py-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}>
            <View className="flex-row items-center justify-between">
              <Text className={`${isDarkMode ? 'text-slate-300' : 'text-slate-700'} font-semibold`}>Profile completion</Text>
              <Text className="text-blue-600 font-bold">{String(stats?.profileCompletion ?? (user?.isProfileComplete ? 100 : 40))}%</Text>
            </View>
            <View className={`mt-4 h-2.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
              <View className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.max(10, Number(stats?.profileCompletion ?? (user?.isProfileComplete ? 100 : 40)))}%` }} />
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('EditProfile')} className="mt-4 self-start rounded-full bg-blue-600 px-4 py-2">
              <Text className="text-white font-bold">Complete profile</Text>
            </TouchableOpacity>
          </View>

          <View className="mt-4 flex-row gap-3">
            <View className={`flex-1 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
              <Text className={`text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Teams</Text>
              <Text className={`mt-1 text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{String(stats.teamsCount ?? 0)}</Text>
            </View>
            <View className={`flex-1 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
              <Text className={`text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Resources</Text>
              <Text className={`mt-1 text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{String(stats.resourcesCount ?? 0)}</Text>
            </View>
            <View className={`flex-1 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
              <Text className={`text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Bookmarks</Text>
              <Text className={`mt-1 text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{String(stats.bookmarksCount ?? 0)}</Text>
            </View>
          </View>

          <View className="mt-3 flex-row gap-3">
            <TouchableOpacity
              onPress={() => navigation.navigate('CreateTeammateRequest', {})}
              className="flex-1 bg-emerald-600 rounded-2xl h-12 items-center justify-center"
            >
              <Text className="text-white font-bold">Create Team</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Resources')}
              className={`flex-1 rounded-2xl h-12 items-center justify-center ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
            >
              <Text className="text-blue-600 font-bold">Resources</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        <View className="px-6 mt-7 flex-row items-center justify-between">
          <Text className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Trending Hackathons
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Main')}>
            <Text className="text-blue-600 font-bold">See all</Text>
          </TouchableOpacity>
        </View>

        <View className="px-6 mt-4">
          {hackathons.map((item, index) => (
            <Animated.View key={item.id} entering={FadeInDown.delay(120 + index * 70).duration(280)}>
              <TouchableOpacity
                onPress={() => navigation.navigate('HackathonDetail', { hackathonId: item.id })}
                className={`mb-4 rounded-[26px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}
              >
                <View className="flex-row items-center justify-between">
                  <Text className={`text-[11px] uppercase font-bold tracking-[1.5px] ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
                    {item.source}
                  </Text>
                  <Text className={`${isDarkMode ? 'text-slate-400' : 'text-slate-500'} text-xs font-semibold`}>
                    {item.deadlineText || 'Open now'}
                  </Text>
                </View>
                <Text className={`mt-2 text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {item.title}
                </Text>
                <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {item.organization || item.source.toUpperCase()}
                </Text>

                <View className="mt-4 flex-row items-center justify-between">
                  <Text className={`${isDarkMode ? 'text-slate-400' : 'text-slate-500'} text-sm`}>
                    {item.prizeAmount || 'Prize details on source'}
                  </Text>
                  <View className="rounded-full bg-blue-600 px-3 py-1.5">
                    <Text className="text-white font-bold text-xs">View details</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}

          {hackathons.length === 0 && (
            <Text className={`mt-6 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              No data yet. Pull to refresh.
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
