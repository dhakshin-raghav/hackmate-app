import { ChevronRight, Clock, Filter, Heart, MapPin, Search, Trophy } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Dimensions, RefreshControl, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../../stores/appStore';
import { useThemeStore } from '../../stores/themeStore';
import { FilterModal } from '../../components/common/FilterModal';
import { SortModal, SortOption } from '../../components/common/SortModal';
import { EmptyState as EmptyStateComponent } from '../../components/common/EmptyState';
import { SkeletonList } from '../../components/common/LoadingState';

const { width } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HackathonsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const { hackathons, filteredHackathons, setHackathonFilters, toggleBookmark, setHackathons, hackathonFilters } = useAppStore();

  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);
  const [currentSort, setCurrentSort] = useState<SortOption>('relevance');
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['All', 'Upcoming', 'Live', 'Registered'];

  useEffect(() => { loadHackathons(); }, []);

  const loadHackathons = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockData = [
        { id: '1', title: 'AI Innovation Challenge 2026', platform: 'Devpost', description: 'Build the next gen AI apps.', startDate: '2026-03-15', endDate: '2026-03-17', prize: 50000, location: 'Online', themes: ['AI/ML', 'Health'], status: 'Upcoming', isBookmarked: true, daysLeft: 12 },
        { id: '2', title: 'Sustainable Tech Hack', platform: 'MLH', description: 'Climate change solutions.', startDate: '2026-04-20', endDate: '2026-04-22', prize: 25000, location: 'Hybrid', themes: ['Climate', 'IoT'], status: 'Live', isBookmarked: false, daysLeft: 2 },
        { id: '3', title: 'FinTech Future Hackathon', platform: 'HackerEarth', description: 'Build the future of finance', startDate: '2026-03-01', endDate: '2026-03-03', prize: 100000, location: 'In-person', themes: ['FinTech', 'Blockchain'], status: 'Upcoming', isBookmarked: false, daysLeft: 5 },
        { id: '4', title: 'Healthcare Innovation Sprint', platform: 'Devpost', description: 'Transform healthcare with tech', startDate: '2026-02-28', endDate: '2026-03-02', prize: 35000, location: 'Online', themes: ['Healthcare', 'AI/ML'], status: 'Live', isBookmarked: true, daysLeft: 1 },
      ];
      setHackathons(mockData);
      setIsLoading(false);
    }, 800);
  };

  const handleSort = (sortBy: SortOption) => {
    setCurrentSort(sortBy);
    // Sorting logic will be handled in the store
  };

  const handleApplyFilters = (filters: any) => {
    setHackathonFilters(filters);
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`} edges={['top']}>

      {/* Filter Modal */}
      <FilterModal
        visible={isFilterModalVisible}
        onClose={() => setIsFilterModalVisible(false)}
        onApply={handleApplyFilters}
        currentFilters={hackathonFilters}
      />

      {/* Sort Modal */}
      <SortModal
        visible={isSortModalVisible}
        onClose={() => setIsSortModalVisible(false)}
        onSelect={handleSort}
        currentSort={currentSort}
      />

      {/* Search & Filter Header */}
      <View className="px-6 py-4">
        <View className="flex-row items-center gap-3">
          <View className={`flex-1 flex-row items-center px-4 h-12 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
            <Search size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            <TextInput
              placeholder="Search hackathons..."
              placeholderTextColor={isDarkMode ? '#475569' : '#94a3b8'}
              value={searchText}
              onChangeText={(text) => { setSearchText(text); setHackathonFilters({ search: text }); }}
              className={`flex-1 ml-2 font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
            />
          </View>
          <TouchableOpacity 
            className={`w-12 h-12 rounded-2xl items-center justify-center border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}
            onPress={() => setIsFilterModalVisible(true)}
          >
            <Filter size={20} color="#3b82f6" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadHackathons} tintColor="#3b82f6" />}
      >
        {/* Horizontal Category Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="py-2 px-6 mb-4">
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveTab(cat)}
              className={`mr-3 px-6 py-2.5 rounded-full border ${activeTab === cat ? 'bg-blue-600 border-blue-600' : (isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100')}`}
            >
              <Text className={`font-bold text-sm ${activeTab === cat ? 'text-white' : (isDarkMode ? 'text-slate-400' : 'text-slate-500')}`}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Opportunity Banner (IRL platforms always have this) */}
        <View className="px-6 mb-8">
          <TouchableOpacity className="bg-blue-600 rounded-[32px] p-6 overflow-hidden">
            <View className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />
            <View className="flex-row items-center bg-white/20 self-start px-2 py-1 rounded-lg mb-4">
              <Trophy size={14} color="white" />
              <Text className="text-white font-bold text-[10px] ml-2 tracking-widest uppercase">Global Spotlight</Text>
            </View>
            <Text className="text-white text-2xl font-black">Google AI Challenge</Text>
            <Text className="text-white/80 font-medium mt-1">Win $100,000 and Mentorship</Text>
            <View className="mt-4 flex-row items-center">
              <Text className="text-white font-bold mr-1">View Spotlight</Text>
              <ChevronRight size={16} color="white" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Results Count */}
        <View className="px-6 mb-4 flex-row justify-between items-center">
          <Text className={`text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Open Opportunities ({filteredHackathons.length})
          </Text>
          <TouchableOpacity onPress={() => setIsSortModalVisible(true)}>
            <Text className="text-blue-600 font-bold">Sort By</Text>
          </TouchableOpacity>
        </View>

        {/* Hackathon Cards */}
        <View className="px-6 pb-24">
          {isLoading ? (
            <SkeletonList count={3} />
          ) : filteredHackathons.length > 0 ? (
            filteredHackathons.map((h, idx) => (
              <HackathonCard key={h.id} item={h} index={idx} isDarkMode={isDarkMode} toggleBookmark={toggleBookmark} navigation={navigation} />
            ))
          ) : (
            <EmptyStateComponent 
              type="search"
              title="No Hackathons Found"
              message="Try adjusting your filters or search keywords"
              actionLabel="Clear Filters"
              onAction={() => {
                setSearchText('');
                setHackathonFilters({ search: '', platforms: [], locationTypes: [], themes: [], prizeRange: null });
              }}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Internal Component: HackathonCard
const HackathonCard = ({ item, index, isDarkMode, toggleBookmark, navigation }: any) => (
  <Animated.View
    entering={FadeInDown.delay(index * 100)}
    className={`mb-5 p-5 rounded-[32px] border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'}`}
  >
    <View className="flex-row justify-between items-start">
      <View className={`px-3 py-1 rounded-lg ${item.status === 'Live' ? 'bg-green-100' : 'bg-blue-100'}`}>
        <Text className={`font-bold text-[10px] uppercase ${item.status === 'Live' ? 'text-green-700' : 'text-blue-700'}`}>
          ● {item.status}
        </Text>
      </View>
      <TouchableOpacity onPress={() => toggleBookmark(item.id)}>
        <Heart size={22} color={item.isBookmarked ? "#ef4444" : "#cbd5e1"} fill={item.isBookmarked ? "#ef4444" : "transparent"} />
      </TouchableOpacity>
    </View>

    <Text className={`text-xl font-black mt-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.title}</Text>
    <Text className="text-slate-500 font-medium text-sm mb-4">{item.platform}</Text>

    <View className="flex-row flex-wrap gap-2 mb-4">
      <View className="flex-row items-center bg-slate-50 px-2 py-1 rounded-md">
        <MapPin size={12} color="#64748b" />
        <Text className="text-slate-500 text-[11px] font-bold ml-1">{item.location}</Text>
      </View>
      <View className="flex-row items-center bg-slate-50 px-2 py-1 rounded-md">
        <Clock size={12} color="#64748b" />
        <Text className="text-slate-500 text-[11px] font-bold ml-1">{item.daysLeft} days left</Text>
      </View>
    </View>

    <View className={`pt-4 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-50'} flex-row justify-between items-center`}>
      <View>
        <Text className="text-slate-400 text-[10px] font-bold uppercase">Prize Pool</Text>
        <Text className="text-green-600 font-black text-xl">${item.prize.toLocaleString()}</Text>
      </View>
      <TouchableOpacity 
        className="bg-blue-600 px-6 py-3 rounded-2xl shadow-lg shadow-blue-500/30"
        onPress={() => navigation.navigate('HackathonDetail', { hackathonId: item.id })}
      >
        <Text className="text-white font-bold">View Details</Text>
      </TouchableOpacity>
    </View>
  </Animated.View>
);

export default HackathonsScreen;