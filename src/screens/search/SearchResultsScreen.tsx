import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { ArrowLeft, Search, X, TrendingUp, Clock } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';
import { EmptyState } from '../../components/common/EmptyState';
import { LoadingState } from '../../components/common/LoadingState';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface SearchResult {
  id: string;
  type: 'hackathon' | 'user' | 'team' | 'resource';
  title: string;
  subtitle: string;
  metadata?: string;
  icon?: string;
}

interface SearchResultsScreenProps {
  route?: {
    params?: {
      initialQuery?: string;
    };
  };
}

const SearchResultsScreen: React.FC<SearchResultsScreenProps> = ({ route }) => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const [searchQuery, setSearchQuery] = useState(route?.params?.initialQuery || '');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'AI Hackathons',
    'Web3 competitions',
    'Machine Learning projects',
  ]);
  const [trendingSearches] = useState<string[]>([
    'Google AI Challenge',
    'Climate Tech',
    'FinTech Innovation',
    'Healthcare AI',
  ]);

  const performSearch = React.useCallback(async (query: string) => {
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockResults: SearchResult[] = [
        {
          id: '1',
          type: 'hackathon' as const,
          title: 'AI Innovation Challenge 2026',
          subtitle: 'Devpost • $50,000 Prize',
          metadata: 'Upcoming • 12 days left',
          icon: '🏆',
        },
        {
          id: '2',
          type: 'hackathon' as const,
          title: 'Sustainable Tech Hack',
          subtitle: 'MLH • $25,000 Prize',
          metadata: 'Live • 2 days left',
          icon: '🏆',
        },
        {
          id: '3',
          type: 'user' as const,
          title: 'Alex Thompson',
          subtitle: 'Stanford University • CS 2025',
          metadata: '23 hackathons',
          icon: '👤',
        },
        {
          id: '4',
          type: 'team' as const,
          title: 'Code Warriors',
          subtitle: 'Looking for ML engineer',
          metadata: '3/4 members',
          icon: '👥',
        },
        {
          id: '5',
          type: 'resource' as const,
          title: 'Complete Guide to React Native',
          subtitle: 'Documentation • Mobile Development',
          metadata: '2.5K views',
          icon: '📄',
        },
      ].filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(query.toLowerCase())
      );

      setResults(mockResults);
      setIsLoading(false);

      // Add to recent searches
      if (query && !recentSearches.includes(query)) {
        setRecentSearches([query, ...recentSearches.slice(0, 4)]);
      }
    }, 500);
  }, [recentSearches]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      performSearch(searchQuery);
    } else {
      setResults([]);
    }
  }, [searchQuery, performSearch]);

  const handleResultPress = (result: SearchResult) => {
    switch (result.type) {
      case 'hackathon':
        navigation.navigate('HackathonDetail', { hackathonId: result.id });
        break;
      case 'user':
        navigation.navigate('Profile', { userId: result.id });
        break;
      case 'team':
        navigation.navigate('TeamDetail', { teamId: result.id });
        break;
      case 'resource':
        navigation.navigate('ResourceDetail', { resourceId: result.id });
        break;
    }
  };

  const handleSearchSelect = (query: string) => {
    setSearchQuery(query);
  };

  const clearRecentSearch = (query: string) => {
    setRecentSearches(recentSearches.filter((s) => s !== query));
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      hackathon: '🏆 Hackathon',
      user: '👤 User',
      team: '👥 Team',
      resource: '📄 Resource',
    };
    return labels[type as keyof typeof labels] || type;
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={['top']}
    >
      {/* Search Header */}
      <View className="px-6 py-4">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className={`w-10 h-10 rounded-full items-center justify-center ${
              isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
            }`}
          >
            <ArrowLeft size={20} color={isDarkMode ? '#ffffff' : '#0f172a'} />
          </TouchableOpacity>

          <View
            className={`flex-1 flex-row items-center px-4 h-12 rounded-2xl border ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-slate-50 border-slate-100'
            }`}
          >
            <Search size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            <TextInput
              autoFocus
              placeholder="Search hackathons, users, teams..."
              placeholderTextColor={isDarkMode ? '#475569' : '#94a3b8'}
              value={searchQuery}
              onChangeText={setSearchQuery}
              className={`flex-1 ml-2 font-medium ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <X size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        keyboardShouldPersistTaps="handled"
      >
        {isLoading ? (
          <LoadingState />
        ) : searchQuery.length === 0 ? (
          // Show suggestions when no search query
          <View>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <View className="px-6 mb-8">
                <View className="flex-row items-center justify-between mb-4">
                  <View className="flex-row items-center">
                    <Clock size={18} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                    <Text
                      className={`ml-2 text-sm font-bold uppercase tracking-wider ${
                        isDarkMode ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      Recent
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => setRecentSearches([])}>
                    <Text className="text-blue-600 font-bold text-sm">Clear All</Text>
                  </TouchableOpacity>
                </View>

                {recentSearches.map((search, index) => (
                  <Animated.View
                    key={search}
                    entering={FadeInDown.delay(index * 50)}
                  >
                    <TouchableOpacity
                      onPress={() => handleSearchSelect(search)}
                      className={`flex-row items-center justify-between p-4 rounded-2xl mb-2 border ${
                        isDarkMode
                          ? 'bg-slate-900 border-slate-800'
                          : 'bg-slate-50 border-slate-100'
                      }`}
                    >
                      <View className="flex-row items-center flex-1">
                        <View
                          className={`w-10 h-10 rounded-full items-center justify-center ${
                            isDarkMode ? 'bg-slate-800' : 'bg-white'
                          }`}
                        >
                          <Clock size={16} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                        </View>
                        <Text
                          className={`ml-3 font-bold ${
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {search}
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={(e) => {
                          e.stopPropagation();
                          clearRecentSearch(search);
                        }}
                      >
                        <X size={16} color={isDarkMode ? '#64748b' : '#94a3b8'} />
                      </TouchableOpacity>
                    </TouchableOpacity>
                  </Animated.View>
                ))}
              </View>
            )}

            {/* Trending Searches */}
            <View className="px-6">
              <View className="flex-row items-center mb-4">
                <TrendingUp size={18} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                <Text
                  className={`ml-2 text-sm font-bold uppercase tracking-wider ${
                    isDarkMode ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  Trending
                </Text>
              </View>

              {trendingSearches.map((search, index) => (
                <Animated.View
                  key={search}
                  entering={FadeInDown.delay(index * 50 + 200)}
                >
                  <TouchableOpacity
                    onPress={() => handleSearchSelect(search)}
                    className={`flex-row items-center p-4 rounded-2xl mb-2 border ${
                      isDarkMode
                        ? 'bg-slate-900 border-slate-800'
                        : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <View className="w-10 h-10 bg-blue-600 rounded-full items-center justify-center">
                      <TrendingUp size={16} color="#ffffff" />
                    </View>
                    <Text
                      className={`ml-3 font-bold flex-1 ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {search}
                    </Text>
                    <View className="px-3 py-1 bg-blue-100 rounded-lg">
                      <Text className="text-blue-700 font-bold text-xs">
                        🔥 Hot
                      </Text>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </View>
        ) : results.length > 0 ? (
          // Show search results
          <View className="px-6">
            <Text
              className={`text-sm font-bold mb-4 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </Text>

            {results.map((result, index) => (
              <Animated.View
                key={result.id}
                entering={FadeInDown.delay(index * 50)}
              >
                <TouchableOpacity
                  onPress={() => handleResultPress(result)}
                  className={`p-5 rounded-[32px] border mb-4 ${
                    isDarkMode
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-100'
                  }`}
                >
                  <View className="flex-row items-start">
                    <View className="mr-4">
                      <Text className="text-3xl">{result.icon}</Text>
                    </View>

                    <View className="flex-1">
                      <View className="flex-row items-center mb-2">
                        <View
                          className={`px-3 py-1 rounded-lg ${
                            isDarkMode ? 'bg-slate-800' : 'bg-slate-50'
                          }`}
                        >
                          <Text
                            className={`text-xs font-bold ${
                              isDarkMode ? 'text-slate-400' : 'text-slate-500'
                            }`}
                          >
                            {getTypeLabel(result.type)}
                          </Text>
                        </View>
                      </View>

                      <Text
                        className={`text-lg font-bold mb-1 ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {result.title}
                      </Text>

                      <Text
                        className={`text-sm font-medium mb-2 ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {result.subtitle}
                      </Text>

                      {result.metadata && (
                        <Text
                          className={`text-xs font-bold ${
                            isDarkMode ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        >
                          {result.metadata}
                        </Text>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        ) : (
          // No results found
          <EmptyState
            type="search"
            title="No Results Found"
            message={`We couldn't find anything matching "${searchQuery}". Try different keywords.`}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SearchResultsScreen;
