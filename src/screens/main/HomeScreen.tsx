import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { useAppStore } from '../../stores/appStore';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

const HomeScreen: React.FC = () => {
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();
  const { 
    hackathons, 
    teams, 
    notifications, 
    unreadNotificationCount,
    setHackathons,
    setTeams,
    setNotifications 
  } = useAppStore();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    // Mock data loading - replace with actual API calls
    setTimeout(() => {
      // Mock hackathons
      setHackathons([
        {
          id: '1',
          title: 'AI Innovation Challenge 2026',
          platform: 'Devpost',
          description: 'Build the next generation of AI applications',
          startDate: '2026-03-15',
          endDate: '2026-03-17',
          prize: 50000,
          location: 'Online',
          themes: ['AI/ML', 'Healthcare'],
          eligibility: ['Students', 'Professionals'],
          status: 'Upcoming',
          externalUrl: 'https://devpost.com/ai-challenge',
          isBookmarked: true,
        },
        {
          id: '2',
          title: 'Sustainable Tech Hackathon',
          platform: 'MLH',
          description: 'Create solutions for environmental challenges',
          startDate: '2026-04-20',
          endDate: '2026-04-22',
          prize: 25000,
          location: 'Hybrid',
          locationCity: 'San Francisco',
          themes: ['Sustainability', 'Climate'],
          eligibility: ['Students'],
          status: 'Upcoming',
          externalUrl: 'https://mlh.io/sustainable-tech',
          isBookmarked: false,
        },
      ]);

      // Mock notifications
      setNotifications([
        {
          id: '1',
          userId: user?.id || '',
          type: 'teammate_request',
          title: 'New Teammate Request',
          message: 'Sarah wants to join your team for AI Challenge',
          read: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          userId: user?.id || '',
          type: 'hackathon_reminder',
          title: 'Hackathon Starting Soon',
          message: 'AI Innovation Challenge starts in 3 days',
          read: false,
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
      ]);
    }, 1000);
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  }, []);

  const upcomingHackathons = hackathons.filter(h => h.status === 'Upcoming').slice(0, 3);
  const bookmarkedHackathons = hackathons.filter(h => h.isBookmarked).slice(0, 2);

  return (
    <SafeAreaView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
      edges={['bottom', 'left', 'right']}
    >
      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="px-6 pt-12 pb-4">
          <View className="flex-row items-center justify-between">
            <View>
              <Text 
                className={`text-2xl font-bold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}
              >
                Welcome back, {user?.name?.split(' ')[0]}! 👋
              </Text>
              <Text 
                className={`text-sm mt-1 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {user?.college} • {user?.major}
              </Text>
            </View>
            
            {/* Notifications */}
            <TouchableOpacity className="relative">
              <View 
                className={`w-12 h-12 rounded-full items-center justify-center ${
                  isDarkMode ? 'bg-gray-800' : 'bg-white'
                } border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}
              >
                <Text className="text-xl">🔔</Text>
              </View>
              {unreadNotificationCount > 0 && (
                <View className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full items-center justify-center">
                  <Text className="text-xs text-white font-bold">
                    {unreadNotificationCount > 9 ? '9+' : unreadNotificationCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="px-6 mb-6">
          <View className="flex-row space-x-3">
            <Card className="flex-1" padding="sm">
              <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                12
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Hackathons Joined
              </Text>
            </Card>
            <Card className="flex-1" padding="sm">
              <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                5
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Teams Formed
              </Text>
            </Card>
            <Card className="flex-1" padding="sm">
              <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                3
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Wins
              </Text>
            </Card>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-6 mb-6">
          <Text 
            className={`text-lg font-semibold mb-3 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Quick Actions
          </Text>
          <View className="flex-row space-x-3">
            <Button
              title="Find Hackathons"
              onPress={() => {}}
              variant="primary"
              size="sm"
              className="flex-1"
            />
            <Button
              title="Find Teammates"
              onPress={() => {}}
              variant="secondary"
              size="sm"
              className="flex-1"
            />
          </View>
        </View>

        {/* Bookmarked Hackathons */}
        {bookmarkedHackathons.length > 0 && (
          <View className="px-6 mb-6">
            <View className="flex-row items-center justify-between mb-3">
              <Text 
                className={`text-lg font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}
              >
                Your Bookmarks
              </Text>
              <TouchableOpacity>
                <Text className="text-primary-600 font-medium">See All</Text>
              </TouchableOpacity>
            </View>
            {bookmarkedHackathons.map((hackathon) => (
              <Card key={hackathon.id} className="mb-3">
                <View className="flex-row items-start">
                  <View className="flex-1">
                    <Text 
                      className={`font-semibold text-base mb-1 ${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      {hackathon.title}
                    </Text>
                    <Text 
                      className={`text-sm mb-2 ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      {hackathon.platform} • ${hackathon.prize.toLocaleString()} prize
                    </Text>
                    <View className="flex-row flex-wrap">
                      {hackathon.themes.map((theme, index) => (
                        <View 
                          key={index}
                          className="bg-primary-100 dark:bg-primary-900 px-2 py-1 rounded-full mr-2 mb-1"
                        >
                          <Text className="text-xs text-primary-700 dark:text-primary-300">
                            {theme}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                  <TouchableOpacity className="ml-3">
                    <Text className="text-xl">❤️</Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))}
          </View>
        )}

        {/* Upcoming Hackathons */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text 
              className={`text-lg font-semibold ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              Trending Hackathons
            </Text>
            <TouchableOpacity>
              <Text className="text-primary-600 font-medium">See All</Text>
            </TouchableOpacity>
          </View>
          {upcomingHackathons.map((hackathon) => (
            <Card key={hackathon.id} className="mb-3">
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text 
                    className={`font-semibold text-base mb-1 ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {hackathon.title}
                  </Text>
                  <Text 
                    className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    Starts {new Date(hackathon.startDate).toLocaleDateString()}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-green-600 font-bold text-sm">
                    ${hackathon.prize.toLocaleString()}
                  </Text>
                  <Text 
                    className={`text-xs ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}
                  >
                    {hackathon.location}
                  </Text>
                </View>
              </View>
            </Card>
          ))}
        </View>

        {/* Recent Activity */}
        <View className="px-6 mb-6">
          <Text 
            className={`text-lg font-semibold mb-3 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Recent Activity
          </Text>
          <Card>
            <View className="space-y-3">
              <View className="flex-row items-center">
                <View className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full items-center justify-center mr-3">
                  <Text className="text-green-600 text-sm">✓</Text>
                </View>
                <View className="flex-1">
                  <Text 
                    className={`font-medium ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    Team formed for AI Challenge
                  </Text>
                  <Text 
                    className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    2 hours ago
                  </Text>
                </View>
              </View>
              
              <View className="flex-row items-center">
                <View className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full items-center justify-center mr-3">
                  <Text className="text-blue-600 text-sm">🔖</Text>
                </View>
                <View className="flex-1">
                  <Text 
                    className={`font-medium ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    Bookmarked Sustainable Tech Hackathon
                  </Text>
                  <Text 
                    className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    1 day ago
                  </Text>
                </View>
              </View>
              
              <View className="flex-row items-center">
                <View className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full items-center justify-center mr-3">
                  <Text className="text-purple-600 text-sm">👥</Text>
                </View>
                <View className="flex-1">
                  <Text 
                    className={`font-medium ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    Posted teammate request
                  </Text>
                  <Text 
                    className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    3 days ago
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </View>
        
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;