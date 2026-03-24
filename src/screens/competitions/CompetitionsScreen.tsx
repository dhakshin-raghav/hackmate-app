import React, { useState } from 'react';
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
import {
  Search,
  Filter,
  Trophy,
  Clock,
  Users,
  TrendingUp,
  BookOpen,
  Code,
  Award,
  Target,
  Zap,
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Competition {
  id: string;
  title: string;
  type: 'coding' | 'design' | 'quiz' | 'innovation';
  platform: string;
  participants: number;
  prize: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status: 'Live' | 'Upcoming' | 'Ended';
  daysLeft?: number;
  badge?: string;
}

const CompetitionsScreen: React.FC = () => {
  const _navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { label: 'All', icon: Trophy },
    { label: 'Coding', icon: Code },
    { label: 'Design', icon: Target },
    { label: 'Quiz', icon: BookOpen },
    { label: 'Innovation', icon: Zap },
  ];

  const competitions: Competition[] = [
    {
      id: '1',
      title: 'Weekly Coding Challenge #234',
      type: 'coding',
      platform: 'LeetCode',
      participants: 12543,
      prize: '$1,000',
      duration: '2 hours',
      difficulty: 'Medium',
      status: 'Live',
      daysLeft: 0,
      badge: 'Hot',
    },
    {
      id: '2',
      title: 'UI/UX Design Sprint',
      type: 'design',
      platform: 'Dribbble',
      participants: 3421,
      prize: '$500',
      duration: '3 days',
      difficulty: 'Easy',
      status: 'Upcoming',
      daysLeft: 3,
    },
    {
      id: '3',
      title: 'Algorithm Mastery Contest',
      type: 'coding',
      platform: 'CodeChef',
      participants: 8932,
      prize: '$2,500',
      duration: '3 hours',
      difficulty: 'Hard',
      status: 'Upcoming',
      daysLeft: 5,
    },
    {
      id: '4',
      title: 'Web3 Innovation Challenge',
      type: 'innovation',
      platform: 'Unstop',
      participants: 5432,
      prize: '$5,000',
      duration: '7 days',
      difficulty: 'Medium',
      status: 'Live',
      daysLeft: 2,
      badge: 'Trending',
    },
    {
      id: '5',
      title: 'Data Science Quiz Marathon',
      type: 'quiz',
      platform: 'Kaggle',
      participants: 6721,
      prize: '$750',
      duration: '1 hour',
      difficulty: 'Medium',
      status: 'Upcoming',
      daysLeft: 1,
    },
  ];

  const filteredCompetitions = competitions.filter((comp) => {
    const matchesSearch = comp.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory =
      activeCategory === 'All' ||
      comp.type === activeCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={['top']}
    >
      {/* Header */}
      <View className="px-6 py-4">
        <Text
          className={`text-3xl font-black ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          Competitions
        </Text>
        <Text
          className={`text-sm mt-1 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Compete, learn, and win prizes
        </Text>
      </View>

      {/* Search & Filter */}
      <View className="px-6 py-4">
        <View className="flex-row items-center gap-3">
          <View
            className={`flex-1 flex-row items-center px-4 h-12 rounded-2xl border ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-slate-50 border-slate-100'
            }`}
          >
            <Search size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            <TextInput
              placeholder="Search competitions..."
              placeholderTextColor={isDarkMode ? '#475569' : '#94a3b8'}
              value={searchText}
              onChangeText={setSearchText}
              className={`flex-1 ml-2 font-medium ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            />
          </View>
          <TouchableOpacity
            className={`w-12 h-12 rounded-2xl items-center justify-center border ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-white border-slate-100'
            }`}
          >
            <Filter size={20} color="#3b82f6" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-6 mb-6"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.label;

            return (
              <TouchableOpacity
                key={category.label}
                onPress={() => setActiveCategory(category.label)}
                className={`mr-3 px-5 py-3 rounded-2xl border flex-row items-center ${
                  isActive
                    ? 'bg-blue-600 border-blue-600'
                    : isDarkMode
                    ? 'bg-slate-900 border-slate-800'
                    : 'bg-white border-slate-100'
                }`}
              >
                <Icon
                  size={16}
                  color={isActive ? '#ffffff' : isDarkMode ? '#94a3b8' : '#64748b'}
                />
                <Text
                  className={`font-bold text-sm ml-2 ${
                    isActive
                      ? 'text-white'
                      : isDarkMode
                      ? 'text-slate-400'
                      : 'text-slate-500'
                  }`}
                >
                  {category.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Stats Banner */}
        <View className="px-6 mb-6">
          <View
            className={`flex-row justify-around p-6 rounded-[32px] border ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-slate-50 border-slate-100'
            }`}
          >
            <StatItem
              icon={Trophy}
              value="24"
              label="Live Now"
              color="#3b82f6"
              isDarkMode={isDarkMode}
            />
            <View
              className={`w-[1px] ${
                isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
              }`}
            />
            <StatItem
              icon={TrendingUp}
              value="156"
              label="This Week"
              color="#8b5cf6"
              isDarkMode={isDarkMode}
            />
            <View
              className={`w-[1px] ${
                isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
              }`}
            />
            <StatItem
              icon={Award}
              value="$45K"
              label="Total Prizes"
              color="#f59e0b"
              isDarkMode={isDarkMode}
            />
          </View>
        </View>

        {/* Competitions List */}
        <View className="px-6">
          {filteredCompetitions.length > 0 ? (
            filteredCompetitions.map((competition, index) => (
              <CompetitionCard
                key={competition.id}
                competition={competition}
                index={index}
                isDarkMode={isDarkMode}
                onPress={() => {
                  // Navigate to competition detail (could be external link)
                }}
              />
            ))
          ) : (
            <EmptyState
              type="search"
              title="No Competitions Found"
              message="Try adjusting your search or category filter."
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Sub-components
interface CompetitionCardProps {
  competition: Competition;
  index: number;
  isDarkMode: boolean;
  onPress: () => void;
}

const CompetitionCard: React.FC<CompetitionCardProps> = ({
  competition,
  index,
  isDarkMode,
  onPress,
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return { bg: 'bg-green-100', text: 'text-green-700' };
      case 'Medium':
        return { bg: 'bg-amber-100', text: 'text-amber-700' };
      case 'Hard':
        return { bg: 'bg-red-100', text: 'text-red-700' };
      default:
        return { bg: 'bg-slate-100', text: 'text-slate-700' };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return { bg: 'bg-green-600', text: 'text-white' };
      case 'Upcoming':
        return { bg: 'bg-blue-600', text: 'text-white' };
      default:
        return { bg: 'bg-slate-600', text: 'text-white' };
    }
  };

  const difficultyColors = getDifficultyColor(competition.difficulty);
  const statusColors = getStatusColor(competition.status);

  return (
    <Animated.View entering={FadeInDown.delay(index * 100)}>
      <TouchableOpacity
        onPress={onPress}
        className={`mb-5 p-5 rounded-[32px] border ${
          isDarkMode
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'
        }`}
      >
        {/* Header */}
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1">
            <View className="flex-row items-center gap-2 mb-2">
              <View className={`px-3 py-1 rounded-lg ${statusColors.bg}`}>
                <Text className={`font-bold text-[10px] uppercase ${statusColors.text}`}>
                  ● {competition.status}
                </Text>
              </View>
              {competition.badge && (
                <View className="px-3 py-1 rounded-lg bg-orange-100">
                  <Text className="font-bold text-[10px] uppercase text-orange-700">
                    🔥 {competition.badge}
                  </Text>
                </View>
              )}
            </View>
          </View>
          <View className={`px-3 py-1 rounded-lg ${difficultyColors.bg}`}>
            <Text className={`font-bold text-xs ${difficultyColors.text}`}>
              {competition.difficulty}
            </Text>
          </View>
        </View>

        {/* Title */}
        <Text
          className={`text-xl font-black mb-1 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          {competition.title}
        </Text>
        <Text
          className={`text-sm font-medium mb-4 ${
            isDarkMode ? 'text-slate-500' : 'text-slate-400'
          }`}
        >
          {competition.platform}
        </Text>

        {/* Stats */}
        <View className="flex-row flex-wrap gap-2 mb-4">
          <InfoChip
            icon={Users}
            text={`${(competition.participants / 1000).toFixed(1)}K`}
            isDarkMode={isDarkMode}
          />
          <InfoChip
            icon={Trophy}
            text={competition.prize}
            isDarkMode={isDarkMode}
          />
          <InfoChip
            icon={Clock}
            text={competition.duration}
            isDarkMode={isDarkMode}
          />
        </View>

        {/* Footer */}
        <View className="flex-row items-center justify-between">
          {competition.daysLeft !== undefined && (
            <Text
              className={`text-sm font-bold ${
                competition.daysLeft <= 1
                  ? 'text-red-500'
                  : isDarkMode
                  ? 'text-slate-400'
                  : 'text-slate-500'
              }`}
            >
              {competition.daysLeft === 0
                ? 'Ending today'
                : `${competition.daysLeft} days left`}
            </Text>
          )}
          <Button
            title="Join Now"
            onPress={onPress}
            size="sm"
            className="px-6"
          />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

interface InfoChipProps {
  icon: any;
  text: string;
  isDarkMode: boolean;
}

const InfoChip: React.FC<InfoChipProps> = ({ icon: Icon, text, isDarkMode }) => (
  <View
    className={`flex-row items-center px-3 py-1.5 rounded-lg ${
      isDarkMode ? 'bg-slate-800' : 'bg-slate-50'
    }`}
  >
    <Icon size={12} color={isDarkMode ? '#94a3b8' : '#64748b'} />
    <Text
      className={`text-xs font-bold ml-1 ${
        isDarkMode ? 'text-slate-300' : 'text-slate-600'
      }`}
    >
      {text}
    </Text>
  </View>
);

interface StatItemProps {
  icon: any;
  value: string;
  label: string;
  color: string;
  isDarkMode: boolean;
}

const StatItem: React.FC<StatItemProps> = ({
  icon: Icon,
  value,
  label,
  color,
  isDarkMode,
}) => (
  <View className="items-center">
    <Icon size={20} color={color} />
    <Text
      className={`text-2xl font-black mt-2 ${
        isDarkMode ? 'text-white' : 'text-slate-900'
      }`}
    >
      {value}
    </Text>
    <Text
      className={`text-xs font-medium ${
        isDarkMode ? 'text-slate-400' : 'text-slate-500'
      }`}
    >
      {label}
    </Text>
  </View>
);

export default CompetitionsScreen;
