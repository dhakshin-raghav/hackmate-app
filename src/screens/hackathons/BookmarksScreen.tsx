import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { Bookmark } from '../../types/api';
import { hackathonsApi } from '../../services/hackathonsApi';

interface BookmarksScreenProps {
  navigation: any;
}

const BookmarksScreen: React.FC<BookmarksScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    const data = await hackathonsApi.bookmarks();
    setBookmarks(data.items);
  };

  useEffect(() => {
    load().catch(() => undefined);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await load();
    } finally {
      setRefreshing(false);
    }
  };

  const onRemove = async (source: string, sourceId: string) => {
    const updated = await hackathonsApi.removeBookmark({ source, sourceId });
    setBookmarks(updated.items);
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f3f7ff]'}`} edges={['top']}>
      <View className="px-6 pt-4 pb-2 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold">Back</Text>
        </TouchableOpacity>
        <Text className={`text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          Bookmarks
        </Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 80, paddingTop: 10 }}
      >
        {bookmarks.map((item) => (
          <View key={`${item.source}:${item.sourceId}`} className={`mb-4 rounded-3xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
            <Text className="text-blue-600 font-bold uppercase text-xs">{item.source}</Text>
            <Text className={`mt-2 text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {item.title}
            </Text>
            <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {item.organization}
            </Text>
            <View className="mt-4 flex-row items-center justify-between">
              <TouchableOpacity onPress={() => navigation.navigate('HackathonDetail', { hackathonId: `${item.source}-${item.sourceId}` })}>
                <Text className="text-blue-600 font-bold">Open</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onRemove(item.source, item.sourceId)}>
                <Text className="text-red-500 font-bold">Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {bookmarks.length === 0 && (
          <Text className={`mt-10 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            No bookmarks yet.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default BookmarksScreen;
