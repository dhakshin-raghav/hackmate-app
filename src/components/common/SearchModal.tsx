import { Building, Calendar, Search, Trophy, Users, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    Modal,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useThemeStore } from '../../stores/themeStore';

const { width, height } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface SearchResult {
  id: string;
  title: string;
  type: 'hackathon' | 'team' | 'event' | 'company';
  subtitle: string;
  participants?: string;
  date?: string;
}

interface SearchModalProps {
  visible: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ visible, onClose }) => {
  const { isDarkMode } = useThemeStore();
  const navigation = useNavigation<NavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock search data
  const mockData: SearchResult[] = [
    {
      id: '1',
      title: 'Global AI Innovation Challenge 2026',
      type: 'hackathon',
      subtitle: 'AI & Machine Learning Competition',
      participants: '2,500+',
      date: 'Mar 15-17, 2026'
    },
    {
      id: '2',
      title: 'Tech Innovators Team',
      type: 'team',
      subtitle: 'Looking for React Native developer',
      participants: '3/5 members'
    },
    {
      id: '3',
      title: 'College Tech Summit',
      type: 'event',
      subtitle: 'Annual technology conference',
      date: 'Apr 8-10, 2026',
      participants: '1,200+'
    },
    {
      id: '4',
      title: 'Google Developer Program',
      type: 'company',
      subtitle: 'Internship opportunities available'
    },
    {
      id: '5',
      title: 'React Native Masters',
      type: 'team',
      subtitle: 'Mobile app development team',
      participants: '4/6 members'
    },
    {
      id: '6',
      title: 'Blockchain Hackathon 2026',
      type: 'hackathon',
      subtitle: 'Cryptocurrency & DeFi Challenge',
      participants: '1,800+',
      date: 'May 20-22, 2026'
    }
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (query.length > 2) {
      // Navigate to full search screen for comprehensive results
      onClose();
      navigation.navigate('Search', { initialQuery: query });
      setSearchQuery('');
      return;
    }

    setIsSearching(true);

    // Simulate search delay
    setTimeout(() => {
      if (query.trim() === '') {
        setSearchResults([]);
      } else {
        const filtered = mockData.filter(item =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(query.toLowerCase())
        );
        setSearchResults(filtered);
      }
      setIsSearching(false);
    }, 300);
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'hackathon':
        return <Trophy size={20} color="#F59E0B" />;
      case 'team':
        return <Users size={20} color="#3B82F6" />;
      case 'event':
        return <Calendar size={20} color="#10B981" />;
      case 'company':
        return <Building size={20} color="#8B5CF6" />;
      default:
        return <Search size={20} color="#6B7280" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hackathon':
        return '#F59E0B';
      case 'team':
        return '#3B82F6';
      case 'event':
        return '#10B981';
      case 'company':
        return '#8B5CF6';
      default:
        return '#6B7280';
    }
  };

  const renderSearchResult = ({ item }: { item: SearchResult }) => (
    <Animated.View
      entering={FadeInUp.delay(100)}
      className={`p-4 border-b ${
        isDarkMode ? 'border-slate-800' : 'border-slate-100'
      }`}
    >
      <TouchableOpacity className="flex-row items-center">
        <View
          style={{ backgroundColor: getTypeColor(item.type) + '20' }}
          className="w-10 h-10 rounded-lg items-center justify-center mr-3"
        >
          {getResultIcon(item.type)}
        </View>
        
        <View className="flex-1">
          <Text
            className={`font-semibold text-base ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {item.title}
          </Text>
          <Text
            className={`text-sm mt-1 ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {item.subtitle}
          </Text>
          
          <View className="flex-row items-center mt-2">
            {item.participants && (
              <Text
                className={`text-xs mr-3 ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                👥 {item.participants}
              </Text>
            )}
            {item.date && (
              <Text
                className={`text-xs ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                📅 {item.date}
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      statusBarTranslucent
    >
      <View
        className="flex-1 bg-black/50"
        style={{ paddingTop: 50 }}
      >
        <Animated.View
          entering={FadeInDown.duration(300)}
          className={`flex-1 mx-4 mt-4 mb-8 rounded-2xl overflow-hidden ${
            isDarkMode ? 'bg-slate-900' : 'bg-white'
          }`}
          style={{
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
          }}
        >
          {/* Search Header */}
          <View
            className={`p-4 border-b ${
              isDarkMode ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            <View className="flex-row items-center">
              <View
                className={`flex-1 flex-row items-center px-4 py-3 rounded-xl ${
                  isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
                }`}
              >
                <Search
                  size={20}
                  color={isDarkMode ? '#94A3B8' : '#64748B'}
                  style={{ marginRight: 12 }}
                />
                <TextInput
                  value={searchQuery}
                  onChangeText={handleSearch}
                  placeholder="Search events, teams, companies..."
                  placeholderTextColor={isDarkMode ? '#94A3B8' : '#64748B'}
                  className={`flex-1 text-base ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                  autoFocus
                />
              </View>
              
              <TouchableOpacity
                onPress={onClose}
                className="ml-3 p-2"
              >
                <X size={24} color={isDarkMode ? '#94A3B8' : '#64748B'} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Search Results */}
          <View className="flex-1">
            {isSearching ? (
              <View className="flex-1 justify-center items-center">
                <Text
                  className={`text-center ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Searching...
                </Text>
              </View>
            ) : searchQuery.trim() === '' ? (
              <View className="flex-1 justify-center items-center px-6">
                <Search
                  size={48}
                  color={isDarkMode ? '#475569' : '#CBD5E1'}
                />
                <Text
                  className={`text-lg font-semibold mt-4 text-center ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Search for hackathons, teams, events, and more
                </Text>
                <Text
                  className={`text-sm mt-2 text-center ${
                    isDarkMode ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  Discover opportunities from across the globe
                </Text>
              </View>
            ) : searchResults.length === 0 ? (
              <View className="flex-1 justify-center items-center px-6">
                <Text
                  className={`text-lg font-semibold ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  No results found
                </Text>
                <Text
                  className={`text-sm mt-2 text-center ${
                    isDarkMode ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  Try searching with different keywords
                </Text>
              </View>
            ) : (
              <FlatList
                data={searchResults}
                renderItem={renderSearchResult}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
              />
            )}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default SearchModal;