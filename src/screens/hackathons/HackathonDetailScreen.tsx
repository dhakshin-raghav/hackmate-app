import React, { useEffect, useMemo, useState } from 'react';
import { Image, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { hackathonsApi } from '../../services/hackathonsApi';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { Bookmark, HackathonCard } from '../../types/api';
import { Button } from '../../components/common/Button';

type Props = NativeStackScreenProps<RootStackParamList, 'HackathonDetail'>;

const HackathonDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { hackathonId } = route.params;
  const { isDarkMode } = useThemeStore();
  const { isAuthenticated } = useAuthStore();

  const [hackathon, setHackathon] = useState<HackathonCard | null>(null);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    (async () => {
      const feed = await hackathonsApi.list({ page: 1, unstopPerPage: 40, devpostPerPage: 20 });
      setHackathon(feed.items.find((item) => item.id === hackathonId) || null);

      if (isAuthenticated) {
        const saved = await hackathonsApi.bookmarks();
        setBookmarks(saved.items);
      }
    })().catch(() => undefined);
  }, [hackathonId, isAuthenticated]);

  const isSaved = useMemo(() => {
    if (!hackathon) return false;
    return bookmarks.some(
      (b) => b.source === hackathon.source && b.sourceId === String(hackathon.sourceId)
    );
  }, [bookmarks, hackathon]);

  const onBookmark = async () => {
    if (!hackathon || !isAuthenticated) return;

    const payload = {
      source: hackathon.source,
      sourceId: String(hackathon.sourceId),
      title: hackathon.title,
      url: hackathon.url || '',
      thumbnailUrl: hackathon.thumbnailUrl || '',
      organization: hackathon.organization || '',
    };

    const updated = isSaved
      ? await hackathonsApi.removeBookmark({ source: hackathon.source, sourceId: String(hackathon.sourceId) })
      : await hackathonsApi.addBookmark(payload);

    setBookmarks(updated.items);
  };

  if (!hackathon) {
    return (
      <SafeAreaView className={`flex-1 items-center justify-center ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f3f7ff]'}`}>
        <Text className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Hackathon not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f3f7ff]'}`} edges={['top']}>
      <View className="px-6 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold">Back</Text>
        </TouchableOpacity>
        {isAuthenticated && (
          <TouchableOpacity onPress={onBookmark}>
            <Text className={`font-bold ${isSaved ? 'text-pink-500' : 'text-blue-600'}`}>
              {isSaved ? 'Saved' : 'Save'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}>
        <View className={`rounded-3xl overflow-hidden ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
          {hackathon.thumbnailUrl ? (
            <Image
              source={{ uri: hackathon.thumbnailUrl }}
              resizeMode="cover"
              className="w-full h-44"
            />
          ) : (
            <View className={`w-full h-44 items-center justify-center ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
              <Text className={`font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>No event image</Text>
            </View>
          )}

          <View className="p-6">
          <Text className="text-blue-600 font-bold uppercase text-xs">{hackathon.source}</Text>
          <Text className={`mt-3 text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {hackathon.title}
          </Text>
          <Text className={`mt-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            {hackathon.organization || 'Organizer not listed'}
          </Text>

          <View className="mt-6">
            <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Deadline</Text>
            <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {hackathon.deadlineText || 'Not available'}
            </Text>
          </View>

          <View className="mt-4">
            <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Mode</Text>
            <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {hackathon.mode || hackathon.location || 'Not specified'}
            </Text>
          </View>

          <View className="mt-4">
            <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Themes</Text>
            <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {hackathon.themes.length ? hackathon.themes.join(', ') : 'No themes listed'}
            </Text>
          </View>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('CreateTeammateRequest', {
                  source: hackathon.source,
                  hackathonId: String(hackathon.sourceId),
                  hackathonTitle: hackathon.title,
                  hackathonUrl: hackathon.url || undefined,
                  deadlineText: hackathon.deadlineText || undefined,
                  thumbnailUrl: hackathon.thumbnailUrl || undefined,
                })
              }
              className="mt-5 bg-emerald-600 rounded-2xl h-12 items-center justify-center"
            >
              <Text className="text-white font-bold">Create Team For This Event</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View className={`absolute bottom-0 left-0 right-0 p-5 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f3f7ff]'}`}>
        <Button
          title="Open Source Link"
          onPress={() => {
            if (hackathon.url) {
              Linking.openURL(hackathon.url);
            }
          }}
          className="rounded-2xl h-14"
        />
      </View>
    </SafeAreaView>
  );
};

export default HackathonDetailScreen;
