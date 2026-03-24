import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import {
  FileText,
  Code,
  Palette,
  Video,
  Search,
  ChevronRight,
  ThumbsUp,
  Download,
  Upload,
  Star,
  TrendingUp,
  BookOpen,
  Layers,
  Filter,
  ArrowLeft,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';

const { width } = Dimensions.get('window');

interface ResourcesScreenProps {
  navigation: any;
}

// Curated Collections - Featured by platform
const CURATED_COLLECTIONS = [
  {
    id: 'getting-started',
    title: 'Getting Started Pack',
    description: 'Essential resources for hackathon beginners',
    icon: '🚀',
    gradient: ['#3b82f6', '#2563eb'],
    resourceCount: 12,
    followers: 2453,
  },
  {
    id: 'ai-ml',
    title: 'AI & ML Toolkit',
    description: 'Best resources for AI/ML projects',
    icon: '🤖',
    gradient: ['#8b5cf6', '#7c3aed'],
    resourceCount: 24,
    followers: 3891,
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Full-stack development resources',
    icon: '🌐',
    gradient: ['#10b981', '#059669'],
    resourceCount: 18,
    followers: 2107,
  },
  {
    id: 'design',
    title: 'Design Essentials',
    description: 'UI/UX design resources and tools',
    icon: '🎨',
    gradient: ['#f59e0b', '#d97706'],
    resourceCount: 15,
    followers: 1745,
  },
];

const RESOURCE_CATEGORIES = [
  { id: 'all', label: 'All Resources', icon: Layers },
  { id: 'code', label: 'Code', icon: Code },
  { id: 'design', label: 'Design', icon: Palette },
  { id: 'tutorial', label: 'Tutorials', icon: Video },
  { id: 'docs', label: 'Documentation', icon: FileText },
];

const mockResources = [
  {
    id: 'r1',
    title: 'React Native Complete Boilerplate',
    type: 'code',
    category: 'Mobile Development',
    uploader: { name: 'Sarah Chen', avatar: 'SC', verified: true },
    upvotes: 1243,
    downloads: 5678,
    views: 12453,
    uploadDate: '2026-02-10',
    description: 'Production-ready React Native template with TypeScript, navigation, state management, and pre-built components.',
    tags: ['React Native', 'TypeScript', 'Template'],
    featured: true,
  },
  {
    id: 'r2',
    title: 'Complete AI Model Training Course',
    type: 'tutorial',
    category: 'Machine Learning',
    uploader: { name: 'Alex Kumar', avatar: 'AK', verified: true },
    upvotes: 892,
    downloads: 3421,
    views: 8934,
    uploadDate: '2026-02-08',
    description: 'Comprehensive guide covering ML fundamentals, model training, optimization, and deployment.',
    tags: ['AI/ML', 'Python', 'TensorFlow'],
    featured: true,
  },
  {
    id: 'r3',
    title: 'Premium UI Design System',
    type: 'design',
    category: 'Design',
    uploader: { name: 'Maria Rodriguez', avatar: 'MR', verified: true },
    upvotes: 2014,
    downloads: 7823,
    views: 15234,
    uploadDate: '2026-02-05',
    description: 'Professional design system with 200+ components, dark mode, and comprehensive documentation.',
    tags: ['Figma', 'Design System', 'UI Kit'],
    featured: true,
  },
  {
    id: 'r4',
    title: 'Secure Backend API Boilerplate',
    type: 'code',
    category: 'Backend',
    uploader: { name: 'John Doe', avatar: 'JD', verified: false },
    upvotes: 567,
    downloads: 2103,
    views: 4567,
    uploadDate: '2026-02-01',
    description: 'Scalable Node.js backend with JWT auth, database integration, and API documentation.',
    tags: ['Node.js', 'Express', 'MongoDB'],
    featured: false,
  },
  {
    id: 'r5',
    title: 'Blockchain Development Guide',
    type: 'tutorial',
    category: 'Web3',
    uploader: { name: 'Emma Wilson', avatar: 'EW', verified: true },
    upvotes: 734,
    downloads: 2891,
    views: 6123,
    uploadDate: '2026-01-28',
    description: 'Learn smart contract development, DeFi protocols, and dApp creation from scratch.',
    tags: ['Blockchain', 'Solidity', 'Web3'],
    featured: false,
  },
  {
    id: 'r6',
    title: 'Mobile App Animation Library',
    type: 'code',
    category: 'Animation',
    uploader: { name: 'Mike Chen', avatar: 'MC', verified: true },
    upvotes: 456,
    downloads: 1567,
    views: 3421,
    uploadDate: '2026-01-25',
    description: '50+ pre-built animations for React Native apps with customizable parameters.',
    tags: ['Animations', 'React Native', 'Reanimated'],
    featured: false,
  },
];

const ResourcesScreen: React.FC<ResourcesScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'code':
        return Code;
      case 'design':
        return Palette;
      case 'tutorial':
        return Video;
      case 'docs':
        return FileText;
      default:
        return Layers;
    }
  };

  const handleResourcePress = (resourceId: string) => {
    navigation.navigate('ResourceDetail', { resourceId });
  };

  const handleCollectionPress = (collectionId: string) => {
    // Navigate to collection detail screen showing all resources in that collection
    navigation.navigate('CollectionDetail', { collectionId });
  };

  const filteredResources = mockResources.filter((r) => {
    const matchesCategory = activeCategory === 'all' || r.type === activeCategory;
    const matchesSearch = searchText === '' || 
      r.title.toLowerCase().includes(searchText.toLowerCase()) ||
      r.description.toLowerCase().includes(searchText.toLowerCase()) ||
      r.tags.some((tag: string) => tag.toLowerCase().includes(searchText.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredResources = mockResources.filter((r) => r.featured);

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={['top']}
    >
      {/* Header */}
      <View
        className={`px-6 py-4 border-b ${
          isDarkMode ? 'border-slate-800' : 'border-slate-100'
        }`}
      >
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className={`w-10 h-10 rounded-full items-center justify-center ${
              isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
            }`}
          >
            <ArrowLeft size={20} color={isDarkMode ? '#ffffff' : '#0f172a'} />
          </TouchableOpacity>

          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={() => setShowFilters(!showFilters)}
              className={`w-10 h-10 rounded-full items-center justify-center ${
                isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              <Filter size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center bg-blue-600 px-4 py-2.5 rounded-full shadow-lg shadow-blue-600/30">
              <Upload size={16} color="white" />
              <Text className="text-white font-bold text-sm ml-2">Upload</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text
          className={`text-3xl font-black mb-2 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          Resources Hub
        </Text>
        <Text
          className={`text-sm ${
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Curated resources from the community
        </Text>

        {/* Search Bar */}
        <View
          className={`mt-4 flex-row items-center px-4 h-12 rounded-2xl border ${
            isDarkMode
              ? 'bg-slate-900 border-slate-800'
              : 'bg-slate-50 border-slate-100'
          }`}
        >
          <Search size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          <TextInput
            placeholder="Search resources, tutorials, templates..."
            placeholderTextColor={isDarkMode ? '#475569' : '#94a3b8'}
            value={searchText}
            onChangeText={setSearchText}
            className={`flex-1 ml-2 font-medium ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
      >
        {/* Curated Collections Section */}
        <View className="py-6">
          <View className="px-6 flex-row items-center justify-between mb-4">
            <View>
              <Text
                className={`text-xl font-black ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Curated Collections
              </Text>
              <Text
                className={`text-xs mt-1 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Handpicked resources for your projects
              </Text>
            </View>
            <TouchableOpacity>
              <Text className="text-blue-600 font-bold text-sm">View All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-6"
          >
            {CURATED_COLLECTIONS.map((collection, index) => (
              <Animated.View
                key={collection.id}
                entering={FadeInRight.delay(index * 100)}
              >
                <TouchableOpacity
                  onPress={() => handleCollectionPress(collection.id)}
                  className={`mr-4 w-72 p-6 rounded-[32px] border ${
                    isDarkMode
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'
                  }`}
                  style={{ width: width * 0.75 }}
                >
                  {/* Gradient Background Effect */}
                  <View className="absolute -right-10 -top-10 w-32 h-32 bg-blue-600/10 rounded-full" />
                  
                  <View className="flex-row items-start justify-between mb-4">
                    <View className="w-14 h-14 bg-blue-600 rounded-2xl items-center justify-center shadow-lg shadow-blue-600/30">
                      <Text className="text-3xl">{collection.icon}</Text>
                    </View>
                    <View className={`px-3 py-1 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                      <Text className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {collection.resourceCount} resources
                      </Text>
                    </View>
                  </View>

                  <Text
                    className={`text-xl font-black mb-2 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {collection.title}
                  </Text>
                  <Text
                    className={`text-sm mb-4 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {collection.description}
                  </Text>

                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <Star size={14} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                      <Text
                        className={`text-xs font-bold ml-1 ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {collection.followers.toLocaleString()} followers
                      </Text>
                    </View>
                    <ChevronRight size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </ScrollView>
        </View>

        {/* Category Filters */}
        <View className="mb-6">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-6 py-2"
          >
            {RESOURCE_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <TouchableOpacity
                  key={category.id}
                  onPress={() => setActiveCategory(category.id)}
                  className={`mr-3 px-5 py-3 rounded-2xl flex-row items-center border ${
                    isActive
                      ? 'bg-blue-600 border-blue-600'
                      : isDarkMode
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-100'
                  }`}
                >
                  <Icon
                    size={18}
                    color={
                      isActive
                        ? '#ffffff'
                        : isDarkMode
                        ? '#94a3b8'
                        : '#64748b'
                    }
                  />
                  <Text
                    className={`font-bold text-sm ml-2 ${
                      isActive
                        ? 'text-white'
                        : isDarkMode
                        ? 'text-slate-400'
                        : 'text-slate-600'
                    }`}
                  >
                    {category.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Featured Resources */}
        {searchText === '' && activeCategory === 'all' && (
          <View className="px-6 mb-6">
            <View className="flex-row items-center mb-4">
              <TrendingUp size={20} color="#F59E0B" />
              <Text
                className={`text-lg font-black ml-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Featured Resources
              </Text>
            </View>

            {featuredResources.slice(0, 3).map((resource, index) => (
              <FeaturedResourceCard
                key={resource.id}
                resource={resource}
                index={index}
                isDarkMode={isDarkMode}
                onPress={() => handleResourcePress(resource.id)}
              />
            ))}
          </View>
        )}

        {/* All Resources */}
        <View className="px-6 pb-24">
          <View className="flex-row items-center justify-between mb-4">
            <Text
              className={`text-lg font-black ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {searchText ? 'Search Results' : 'All Resources'} ({filteredResources.length})
            </Text>
            <TouchableOpacity className="flex-row items-center">
              <BookOpen size={16} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              <Text
                className={`text-xs font-bold ml-1 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Most Popular
              </Text>
            </TouchableOpacity>
          </View>

          {filteredResources.map((resource, index) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              index={index}
              isDarkMode={isDarkMode}
              onPress={() => handleResourcePress(resource.id)}
              getTypeIcon={getTypeIcon}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Sub-components
interface FeaturedResourceCardProps {
  resource: any;
  index: number;
  isDarkMode: boolean;
  onPress: () => void;
}

const FeaturedResourceCard: React.FC<FeaturedResourceCardProps> = ({
  resource,
  index,
  isDarkMode,
  onPress,
}) => (
  <Animated.View entering={FadeInDown.delay(index * 100)}>
    <TouchableOpacity
      onPress={onPress}
      className={`mb-4 p-6 rounded-[32px] border ${
        isDarkMode
          ? 'bg-slate-900 border-slate-700'
          : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'
      }`}
    >
      {/* Featured Badge */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="px-3 py-1.5 bg-amber-100 rounded-full">
          <Text className="text-amber-700 font-bold text-xs">⭐ FEATURED</Text>
        </View>
        {resource.uploader.verified && (
          <View className="px-3 py-1.5 bg-blue-100 rounded-full">
            <Text className="text-blue-700 font-bold text-xs">✓ Verified</Text>
          </View>
        )}
      </View>

      {/* Title & Category */}
      <Text
        className={`text-2xl font-black mb-2 ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}
      >
        {resource.title}
      </Text>

      <View
        className={`self-start px-3 py-1.5 rounded-lg mb-3 ${
          isDarkMode ? 'bg-blue-600/20' : 'bg-blue-50'
        }`}
      >
        <Text
          className={`text-xs font-bold ${
            isDarkMode ? 'text-blue-400' : 'text-blue-600'
          }`}
        >
          {resource.category}
        </Text>
      </View>

      {/* Description */}
      <Text
        className={`text-sm mb-4 leading-6 ${
          isDarkMode ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        {resource.description}
      </Text>

      {/* Tags */}
      <View className="flex-row flex-wrap gap-2 mb-4">
        {resource.tags.map((tag: string) => (
          <View
            key={tag}
            className={`px-3 py-1 rounded-lg ${
              isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              #{tag}
            </Text>
          </View>
        ))}
      </View>

      {/* Stats Row */}
      <View
        className={`flex-row items-center pt-4 border-t ${
          isDarkMode ? 'border-slate-700' : 'border-slate-200'
        }`}
      >
        <View className="flex-row items-center mr-6">
          <ThumbsUp size={18} color="#3b82f6" />
          <Text className="text-blue-600 font-black ml-2">
            {resource.upvotes.toLocaleString()}
          </Text>
        </View>
        <View className="flex-row items-center mr-6">
          <Download size={18} color="#10b981" />
          <Text className="text-green-600 font-black ml-2">
            {resource.downloads.toLocaleString()}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Text
            className={`text-sm font-bold ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {resource.views.toLocaleString()} views
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  </Animated.View>
);

interface ResourceCardProps {
  resource: any;
  index: number;
  isDarkMode: boolean;
  onPress: () => void;
  getTypeIcon: (type: string) => any;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  index,
  isDarkMode,
  onPress,
  getTypeIcon,
}) => {
  const TypeIcon = getTypeIcon(resource.type);

  return (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <TouchableOpacity
        onPress={onPress}
        className={`mb-4 p-5 rounded-[32px] border ${
          isDarkMode
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-100 shadow-lg shadow-slate-200/40'
        }`}
      >
        {/* Header Row */}
        <View className="flex-row items-start mb-3">
          <View
            className={`w-14 h-14 rounded-2xl items-center justify-center mr-3 ${
              isDarkMode ? 'bg-blue-600/20' : 'bg-blue-50'
            }`}
          >
            <TypeIcon size={24} color="#3b82f6" />
          </View>
          <View className="flex-1">
            <Text
              className={`text-lg font-black mb-1 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
              numberOfLines={2}
            >
              {resource.title}
            </Text>
            <View
              className={`self-start px-3 py-1 rounded-lg ${
                isDarkMode ? 'bg-slate-800' : 'bg-slate-50'
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {resource.category}
              </Text>
            </View>
          </View>
          {resource.uploader.verified && (
            <View className="w-6 h-6 bg-blue-600 rounded-full items-center justify-center">
              <Text className="text-white text-xs font-bold">✓</Text>
            </View>
          )}
        </View>

        {/* Description */}
        <Text
          className={`text-sm mb-3 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}
          numberOfLines={2}
        >
          {resource.description}
        </Text>

        {/* Tags */}
        <View className="flex-row flex-wrap gap-2 mb-3">
          {resource.tags.slice(0, 3).map((tag: string) => (
            <View
              key={tag}
              className={`px-2 py-1 rounded-md ${
                isDarkMode ? 'bg-slate-800' : 'bg-slate-50'
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {tag}
              </Text>
            </View>
          ))}
        </View>

        {/* Uploader Info */}
        <View className="flex-row items-center mb-3">
          <View className="w-8 h-8 bg-blue-600 rounded-full items-center justify-center mr-2">
            <Text className="text-white font-bold text-xs">
              {resource.uploader.avatar}
            </Text>
          </View>
          <Text
            className={`text-sm font-bold ${
              isDarkMode ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {resource.uploader.name}
          </Text>
          <Text
            className={`text-xs ml-2 ${
              isDarkMode ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            • {new Date(resource.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Text>
        </View>

        {/* Stats Row */}
        <View
          className={`flex-row items-center justify-between pt-3 border-t ${
            isDarkMode ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <View className="flex-row items-center gap-4">
            <View className="flex-row items-center">
              <ThumbsUp size={14} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              <Text
                className={`text-sm font-bold ml-1 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {resource.upvotes >= 1000 
                  ? `${(resource.upvotes / 1000).toFixed(1)}K`
                  : resource.upvotes}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Download size={14} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              <Text
                className={`text-sm font-bold ml-1 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {resource.downloads >= 1000
                  ? `${(resource.downloads / 1000).toFixed(1)}K`
                  : resource.downloads}
              </Text>
            </View>
          </View>
          
          <View className="px-3 py-1.5 bg-blue-600 rounded-xl">
            <Text className="text-white font-bold text-xs">View</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default ResourcesScreen;
