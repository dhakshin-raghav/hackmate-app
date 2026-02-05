import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, RefreshControl, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Filter, Calendar, MapPin, Trophy, Heart, Clock, ChevronRight } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { useAppStore } from '../../stores/appStore';
import { Button } from '../../components/common/Button';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const HackathonsScreen: React.FC = () => {
  const { isDarkMode } = useThemeStore();
  const { hackathons, filteredHackathons, setHackathonFilters, toggleBookmark, setHackathons } = useAppStore();

  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Upcoming', 'Live', 'Registered'];

  useEffect(() => { loadHackathons(); }, []);

  const loadHackathons = async () => {
    const mockData = [
      { id: '1', title: 'AI Innovation Challenge 2026', platform: 'Devpost', description: 'Build the next gen AI apps.', startDate: '2026-03-15', endDate: '2026-03-17', prize: 50000, location: 'Online', themes: ['AI/ML', 'Health'], status: 'Upcoming', isBookmarked: true, daysLeft: 12 },
      { id: '2', title: 'Sustainable Tech Hack', platform: 'MLH', description: 'Climate change solutions.', startDate: '2026-04-20', endDate: '2026-04-22', prize: 25000, location: 'Hybrid', status: 'Live', isBookmarked: false, daysLeft: 2 },
    ];
    setHackathons(mockData);
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`} edges={['top']}>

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
          <TouchableOpacity className={`w-12 h-12 rounded-2xl items-center justify-center border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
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
          <TouchableOpacity><Text className="text-blue-600 font-bold">Sort By</Text></TouchableOpacity>
        </View>

        {/* Hackathon Cards */}
        <View className="px-6 pb-24">
          {filteredHackathons.length > 0 ? (
            filteredHackathons.map((h, idx) => (
              <HackathonCard key={h.id} item={h} index={idx} isDarkMode={isDarkMode} toggleBookmark={toggleBookmark} />
            ))
          ) : (
            <EmptyState isDarkMode={isDarkMode} />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Internal Component: HackathonCard
const HackathonCard = ({ item, index, isDarkMode, toggleBookmark }: any) => (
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
      <TouchableOpacity className="bg-blue-600 px-6 py-3 rounded-2xl shadow-lg shadow-blue-500/30">
        <Text className="text-white font-bold">View Details</Text>
      </TouchableOpacity>
    </View>
  </Animated.View>
);

const EmptyState = ({ isDarkMode }: any) => (
  <View className="items-center py-20">
    <Search size={48} color={isDarkMode ? '#334155' : '#e2e8f0'} />
    <Text className={`text-lg font-bold mt-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>No results found</Text>
    <Text className="text-slate-500 text-center px-10 mt-2">Try adjusting your filters or search keywords</Text>
  </View>
);

export default HackathonsScreen;