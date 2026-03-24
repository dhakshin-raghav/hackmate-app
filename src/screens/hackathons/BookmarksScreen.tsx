import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Bookmark,
  Heart,
  Trophy,
  Calendar,
  MapPin,
  Trash2,
  Bell,
  BellOff,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { useAppStore } from '../../stores/appStore';

interface BookmarksScreenProps {
  navigation: any;
}

const BookmarksScreen: React.FC<BookmarksScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const { hackathons, toggleBookmark } = useAppStore();
  const [reminders, setReminders] = useState<Record<string, boolean>>({});

  const bookmarkedHackathons = hackathons.filter((h) => h.isBookmarked);

  const toggleReminder = (hackathonId: string) => {
    setReminders((prev) => ({
      ...prev,
      [hackathonId]: !prev[hackathonId],
    }));
  };

  const handleRemoveBookmark = (hackathonId: string, title: string) => {
    Alert.alert(
      'Remove Bookmark',
      `Remove "${title}" from bookmarks?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => toggleBookmark(hackathonId),
        },
      ]
    );
  };

  const handleCardPress = (hackathonId: string) => {
    navigation.navigate('HackathonDetail', { hackathonId });
  };

  if (bookmarkedHackathons.length === 0) {
    return (
      <SafeAreaView
        className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
        edges={['top']}
      >
        {/* Header */}
        <View className="px-6 py-4 border-b border-slate-800">
          <Text
            className={`text-3xl font-black ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Bookmarks
          </Text>
        </View>

        {/* Empty State */}
        <View className="flex-1 items-center justify-center px-8">
          <Animated.View
            entering={FadeInDown}
            className="items-center"
          >
            <View
              className="w-24 h-24 rounded-full items-center justify-center mb-6"
              style={{ backgroundColor: '#3b82f620' }}
            >
              <Bookmark size={48} color="#3b82f6" />
            </View>
            <Text
              className={`text-2xl font-bold text-center mb-3 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              No Bookmarks Yet
            </Text>
            <Text
              className={`text-base text-center mb-6 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Save hackathons you're interested in to easily find them later
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Hackathons')}
              className="bg-blue-600 px-6 py-3 rounded-full"
            >
              <Text className="text-white font-bold">Browse Hackathons</Text>
            </TouchableOpacity>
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
      {/* Header */}
      <View className="px-6 py-4 border-b border-slate-800">
        <Text
          className={`text-3xl font-black ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          Bookmarks
        </Text>
        <Text
          className={`text-sm mt-1 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {bookmarkedHackathons.length} saved hackathon
          {bookmarkedHackathons.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24 }}
      >
        {bookmarkedHackathons.map((hackathon, index) => (
          <Animated.View
            key={hackathon.id}
            entering={FadeInDown.delay(index * 100)}
          >
            <TouchableOpacity
              onPress={() => handleCardPress(hackathon.id)}
              className={`mb-4 p-5 rounded-3xl border ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              {/* Header Row */}
              <View className="flex-row items-start justify-between mb-3">
                <View className="flex-1 mr-3">
                  {/* Platform Badge */}
                  <View
                    className={`self-start px-2 py-1 rounded-lg mb-2 ${
                      isDarkMode ? 'bg-blue-600/20' : 'bg-blue-50'
                    }`}
                  >
                    <Text
                      className={`text-xs font-bold ${
                        isDarkMode ? 'text-blue-400' : 'text-blue-600'
                      }`}
                    >
                      {hackathon.platform}
                    </Text>
                  </View>

                  {/* Title */}
                  <Text
                    className={`text-xl font-black mb-2 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                    numberOfLines={2}
                  >
                    {hackathon.title}
                  </Text>
                </View>

                {/* Bookmark Button */}
                <TouchableOpacity
                  onPress={() =>
                    handleRemoveBookmark(hackathon.id, hackathon.title)
                  }
                >
                  <Heart size={24} color="#ef4444" fill="#ef4444" />
                </TouchableOpacity>
              </View>

              {/* Info Row */}
              <View className="flex-row flex-wrap gap-3 mb-3">
                <View className="flex-row items-center">
                  <Calendar
                    size={14}
                    color={isDarkMode ? '#94a3b8' : '#64748b'}
                  />
                  <Text
                    className={`ml-1 text-xs font-medium ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {new Date(hackathon.startDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <Trophy
                    size={14}
                    color={isDarkMode ? '#94a3b8' : '#64748b'}
                  />
                  <Text
                    className={`ml-1 text-xs font-medium ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    ${hackathon.prize.toLocaleString()}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <MapPin
                    size={14}
                    color={isDarkMode ? '#94a3b8' : '#64748b'}
                  />
                  <Text
                    className={`ml-1 text-xs font-medium ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {hackathon.location}
                  </Text>
                </View>
              </View>

              {/* Themes */}
              <View className="flex-row flex-wrap gap-2 mb-4">
                {hackathon.themes.slice(0, 3).map((theme, idx) => (
                  <View
                    key={idx}
                    className={`px-2 py-1 rounded-full ${
                      isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
                    }`}
                  >
                    <Text
                      className={`text-xs font-bold ${
                        isDarkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      {theme}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Reminder Toggle */}
              <View
                className={`flex-row items-center justify-between pt-4 border-t ${
                  isDarkMode ? 'border-slate-800' : 'border-slate-100'
                }`}
              >
                <View className="flex-row items-center">
                  {reminders[hackathon.id] ? (
                    <Bell size={16} color="#3b82f6" />
                  ) : (
                    <BellOff size={16} color={isDarkMode ? '#64748b' : '#94a3b8'} />
                  )}
                  <Text
                    className={`ml-2 text-sm font-medium ${
                      reminders[hackathon.id]
                        ? 'text-blue-600'
                        : isDarkMode
                        ? 'text-slate-400'
                        : 'text-slate-600'
                    }`}
                  >
                    Deadline Reminder
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => toggleReminder(hackathon.id)}
                  className={`px-3 py-1.5 rounded-full ${
                    reminders[hackathon.id]
                      ? 'bg-blue-600'
                      : isDarkMode
                      ? 'bg-slate-800'
                      : 'bg-slate-100'
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${
                      reminders[hackathon.id]
                        ? 'text-white'
                        : isDarkMode
                        ? 'text-slate-400'
                        : 'text-slate-600'
                    }`}
                  >
                    {reminders[hackathon.id] ? 'ON' : 'OFF'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default BookmarksScreen;
