import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { useAppStore } from '../../stores/appStore';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

const HackathonsScreen: React.FC = () => {
  const { isDarkMode } = useThemeStore();
  const { 
    hackathons, 
    filteredHackathons, 
    hackathonFilters, 
    setHackathonFilters,
    toggleBookmark,
    setHackathons 
  } = useAppStore();
  
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    loadHackathons();
  }, []);

  const loadHackathons = async () => {
    // Mock data - replace with actual API call
    const mockHackathons = [
      {
        id: '1',
        title: 'AI Innovation Challenge 2026',
        platform: 'Devpost',
        description: 'Build the next generation of AI applications that will transform industries.',
        startDate: '2026-03-15',
        endDate: '2026-03-17',
        prize: 50000,
        location: 'Online' as const,
        themes: ['AI/ML', 'Healthcare', 'Innovation'],
        eligibility: ['Students', 'Professionals'],
        status: 'Upcoming' as const,
        externalUrl: 'https://devpost.com/ai-challenge',
        isBookmarked: true,
      },
      {
        id: '2',
        title: 'Sustainable Tech Hackathon',
        platform: 'MLH',
        description: 'Create innovative solutions for environmental challenges and climate change.',
        startDate: '2026-04-20',
        endDate: '2026-04-22',
        prize: 25000,
        location: 'Hybrid' as const,
        locationCity: 'San Francisco',
        themes: ['Sustainability', 'Climate', 'Environment'],
        eligibility: ['Students'],
        status: 'Upcoming' as const,
        externalUrl: 'https://mlh.io/sustainable-tech',
        isBookmarked: false,
      },
      {
        id: '3',
        title: 'FinTech Revolution 2026',
        platform: 'HackerEarth',
        description: 'Revolutionize financial services with blockchain and AI technologies.',
        startDate: '2026-05-10',
        endDate: '2026-05-12',
        prize: 75000,
        location: 'In-person' as const,
        locationCity: 'New York',
        themes: ['FinTech', 'Blockchain', 'AI'],
        eligibility: ['Students', 'Professionals'],
        status: 'Upcoming' as const,
        externalUrl: 'https://hackerearth.com/fintech-revolution',
        isBookmarked: false,
      },
      {
        id: '4',
        title: 'Healthcare Innovation Hub',
        platform: 'Devpost',
        description: 'Develop solutions to improve healthcare accessibility and patient outcomes.',
        startDate: '2026-06-01',
        endDate: '2026-06-03',
        prize: 40000,
        location: 'Online' as const,
        themes: ['Healthcare', 'Innovation', 'AI/ML'],
        eligibility: ['Students'],
        status: 'Upcoming' as const,
        externalUrl: 'https://devpost.com/healthcare-hub',
        isBookmarked: true,
      },
    ];
    
    setHackathons(mockHackathons);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHackathons();
    setRefreshing(false);
  };

  const handleSearch = (text: string) => {
    setSearchText(text);
    setHackathonFilters({ search: text });
  };

  const clearFilters = () => {
    setSearchText('');
    setHackathonFilters({ 
      search: '', 
      platforms: [], 
      themes: [], 
      locationTypes: [] 
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return 'bg-green-500';
      case 'Upcoming':
        return 'bg-blue-500';
      case 'Ended':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <SafeAreaView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
      edges={['bottom', 'left', 'right']}
    >
      {/* Header with Search */}
      <View className="px-6 pt-12 pb-4 border-b border-gray-200 dark:border-gray-700">
        <View className={`flex-row items-center px-4 py-3 rounded-lg ${
          isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'
        } border`}>
          <Text className="text-xl mr-3">🔍</Text>
          <TextInput
            placeholder="Search hackathons..."
            placeholderTextColor={isDarkMode ? '#9CA3AF' : '#6B7280'}
            value={searchText}
            onChangeText={handleSearch}
            className={`flex-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={clearFilters}>
              <Text className="text-gray-500 ml-2">✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Summary */}
      {hackathonFilters.search && (
        <View className="px-6 py-2">
          <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Showing results for "{hackathonFilters.search}"
          </Text>
        </View>
      )}

      {/* Hackathons List */}
      <ScrollView 
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="px-6 py-4">
          {filteredHackathons.length > 0 ? (
            <>
              <Text className={`text-lg font-semibold mb-4 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {filteredHackathons.length} Hackathon{filteredHackathons.length !== 1 ? 's' : ''} Found
              </Text>
              
              {filteredHackathons.map((hackathon) => (
                <Card key={hackathon.id} className="mb-4">
                  <View className="space-y-3">
                    {/* Header */}
                    <View className="flex-row items-start justify-between">
                      <View className="flex-1 mr-3">
                        <View className="flex-row items-center mb-1">
                          <View className={`w-2 h-2 rounded-full mr-2 ${getStatusColor(hackathon.status)}`} />
                          <Text className={`text-xs font-medium ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            {hackathon.platform} • {hackathon.status}
                          </Text>
                        </View>
                        <Text className={`text-lg font-bold ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {hackathon.title}
                        </Text>
                      </View>
                      
                      <TouchableOpacity 
                        onPress={() => toggleBookmark(hackathon.id)}
                        className="p-2"
                      >
                        <Text className="text-xl">
                          {hackathon.isBookmarked ? '❤️' : '🤍'}
                        </Text>
                      </TouchableOpacity>
                    </View>

                    {/* Description */}
                    <Text className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {hackathon.description}
                    </Text>

                    {/* Details */}
                    <View className="flex-row items-center justify-between">
                      <View className="flex-1">
                        <Text className={`text-sm font-medium ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          📅 {formatDate(hackathon.startDate)} - {formatDate(hackathon.endDate)}
                        </Text>
                        <Text className={`text-sm ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          📍 {hackathon.location}
                          {hackathon.locationCity && ` • ${hackathon.locationCity}`}
                        </Text>
                      </View>
                      
                      <View className="items-end">
                        <Text className="text-green-600 font-bold text-lg">
                          ${hackathon.prize.toLocaleString()}
                        </Text>
                        <Text className={`text-xs ${
                          isDarkMode ? 'text-gray-500' : 'text-gray-500'
                        }`}>
                          Prize Pool
                        </Text>
                      </View>
                    </View>

                    {/* Themes */}
                    <View className="flex-row flex-wrap">
                      {hackathon.themes.map((theme, index) => (
                        <View 
                          key={index}
                          className="bg-primary-100 dark:bg-primary-900 px-3 py-1 rounded-full mr-2 mb-2"
                        >
                          <Text className="text-xs font-medium text-primary-700 dark:text-primary-300">
                            {theme}
                          </Text>
                        </View>
                      ))}
                    </View>

                    {/* Actions */}
                    <View className="flex-row space-x-3 pt-2">
                      <Button
                        title="View Details"
                        onPress={() => {}}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      />
                      <Button
                        title="Register"
                        onPress={() => {}}
                        variant="primary"
                        size="sm"
                        className="flex-1"
                      />
                    </View>
                  </View>
                </Card>
              ))}
            </>
          ) : (
            <View className="items-center py-12">
              <Text className="text-6xl mb-4">🔍</Text>
              <Text className={`text-lg font-medium mb-2 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                No hackathons found
              </Text>
              <Text className={`text-center ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Try adjusting your search or filters
              </Text>
              {hackathonFilters.search && (
                <Button
                  title="Clear Search"
                  onPress={clearFilters}
                  variant="outline"
                  size="sm"
                  className="mt-4"
                />
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HackathonsScreen;