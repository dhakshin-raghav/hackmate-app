import React, { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { profileApi } from '../../services/profileApi';
import { AuthUser } from '../../types/api';

interface ProfileScreenProps {
  navigation: any;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { isDarkMode, theme, setTheme } = useThemeStore();
  const { user, logout } = useAuthStore();
  const [profile, setProfile] = useState<AuthUser | null>(null);
  const [stats, setStats] = useState<Record<string, unknown>>({});
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const [me, summary] = await Promise.all([profileApi.me(), profileApi.stats().catch(() => ({}))]);
    setProfile(me);
    setStats(summary);
  }, []);

  useEffect(() => {
    load().catch(() => undefined);
  }, [load]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await load();
    } finally {
      setRefreshing(false);
    }
  };

  const active = profile || user;

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ padding: 24, paddingBottom: 120 }}
      >
        <Animated.View entering={FadeInDown.duration(300)} className={`rounded-[28px] border p-6 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}>
          <Text className={`text-xs uppercase tracking-[2px] font-bold ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
            Your Identity
          </Text>
          <Text className={`mt-2 text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {active?.name || active?.email || 'My Profile'}
          </Text>
          <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{active?.email}</Text>
          <Text className={`mt-3 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            {active?.bio || 'No bio yet. Complete your profile for better team matches.'}
          </Text>
          <View className="mt-4 flex-row flex-wrap gap-2">
            {(active?.skills || []).slice(0, 6).map((skill) => (
              <View key={skill} className={`rounded-full px-3 py-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
                <Text className={`text-xs font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{skill}</Text>
              </View>
            ))}
            {(!active?.skills || active.skills.length === 0) && (
              <Text className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Add skills to improve team matching.</Text>
            )}
          </View>
        </Animated.View>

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
            <Text className={`text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Saved</Text>
            <Text className={`mt-1 text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{String(stats.bookmarksCount ?? 0)}</Text>
          </View>
        </View>

        <View className={`mt-4 rounded-[24px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}>
          <Text className={`text-sm font-bold uppercase tracking-[1.5px] ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Appearance
          </Text>
          <Text className={`mt-1 text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Choose your theme preference
          </Text>
          <View className="mt-3 flex-row gap-2">
            {(['light', 'dark', 'system'] as const).map((option) => {
              const activeOption = theme === option;
              return (
                <TouchableOpacity
                  key={option}
                  onPress={() => setTheme(option)}
                  className={`rounded-full px-4 py-2 ${activeOption ? 'bg-blue-600' : isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}
                >
                  <Text className={`text-xs font-bold uppercase ${activeOption ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View className={`mt-4 rounded-[24px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}>
          <Text className={`text-sm font-bold uppercase tracking-[1.5px] ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            App Settings
          </Text>
          <TouchableOpacity className="mt-3 flex-row items-center justify-between">
            <Text className={`${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Notifications</Text>
            <Text className="text-blue-600 font-bold">Enabled</Text>
          </TouchableOpacity>
          <TouchableOpacity className="mt-3 flex-row items-center justify-between">
            <Text className={`${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Privacy</Text>
            <Text className="text-blue-600 font-bold">Manage</Text>
          </TouchableOpacity>
          <TouchableOpacity className="mt-3 flex-row items-center justify-between">
            <Text className={`${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Security</Text>
            <Text className="text-blue-600 font-bold">Review</Text>
          </TouchableOpacity>
        </View>

        <View className={`mt-4 rounded-[24px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}>
          <Text className={`text-sm font-bold uppercase tracking-[1.5px] ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            App Info
          </Text>
          <View className="mt-3 flex-row items-center justify-between">
            <Text className={`${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Version</Text>
            <Text className={`${isDarkMode ? 'text-slate-300' : 'text-slate-700'} font-semibold`}>1.0.0</Text>
          </View>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className={`${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Backend</Text>
            <Text className="text-emerald-500 font-semibold">Connected</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('EditProfile')}
          className="mt-5 bg-blue-600 rounded-2xl h-12 items-center justify-center"
        >
          <Text className="text-white font-bold">Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={logout}
          className="mt-3 bg-rose-600 rounded-2xl h-12 items-center justify-center"
        >
          <Text className="text-white font-bold">Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
