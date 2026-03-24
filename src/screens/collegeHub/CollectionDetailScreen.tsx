import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import {
  ArrowLeft,
  Share2,
  Star,
  StarOff,
  Code,
  Palette,
  Video,
  FileText,
  Layers,
  ThumbsUp,
  Download,
  Eye,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';

interface CollectionDetailScreenProps {
  route: {
    params: {
      collectionId: string;
    };
  };
  navigation: any;
}

// Mock collection details - in real app, fetch by ID
const COLLECTION_DETAILS: { [key: string]: any } = {
  'getting-started': {
    id: 'getting-started',
    title: 'Getting Started Pack',
    description: 'Essential resources for hackathon beginners to kickstart their journey',
    longDescription: 'This curated collection contains everything a beginner needs to prepare for hackathons. From project templates to learning resources, we\'ve got you covered. Perfect for first-time hackers looking to build their first project.',
    icon: '🚀',
    curator: {
      name: 'Unstop Team',
      avatar: 'U',
      verified: true,
    },
    resourceCount: 12,
    followers: 2453,
    tags: ['Beginner-Friendly', 'Templates', 'Tutorials', 'Getting Started'],
    createdDate: '2025-12-15',
    lastUpdated: '2026-02-10',
  },
  'ai-ml': {
    id: 'ai-ml',
    title: 'AI & ML Toolkit',
    description: 'Best resources for AI/ML projects and competitions',
    longDescription: 'A comprehensive collection of AI and Machine Learning resources curated by industry experts. Includes model templates, training guides, datasets, and deployment strategies.',
    icon: '🤖',
    curator: {
      name: 'AI Community',
      avatar: 'AC',
      verified: true,
    },
    resourceCount: 24,
    followers: 3891,
    tags: ['AI/ML', 'Deep Learning', 'TensorFlow', 'PyTorch'],
    createdDate: '2025-11-20',
    lastUpdated: '2026-02-08',
  },
  'web-dev': {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Full-stack development resources and tools',
    longDescription: 'Everything you need for modern web development. From frontend frameworks to backend APIs, this collection has it all. Build production-ready web applications.',
    icon: '🌐',
    curator: {
      name: 'Dev Masters',
      avatar: 'DM',
      verified: true,
    },
    resourceCount: 18,
    followers: 2107,
    tags: ['React', 'Node.js', 'Full-Stack', 'Web Dev'],
    createdDate: '2025-10-05',
    lastUpdated: '2026-02-05',
  },
  'design': {
    id: 'design',
    title: 'Design Essentials',
    description: 'UI/UX design resources and tools for hackers',
    longDescription: 'Professional design resources for creating stunning user interfaces. Includes design systems, icon libraries, color palettes, and UI kits.',
    icon: '🎨',
    curator: {
      name: 'Design Pro',
      avatar: 'DP',
      verified: true,
    },
    resourceCount: 15,
    followers: 1745,
    tags: ['UI/UX', 'Figma', 'Design Systems', 'Icons'],
    createdDate: '2025-09-12',
    lastUpdated: '2026-01-28',
  },
};

// Mock resources in collection
const COLLECTION_RESOURCES: { [key: string]: any[] } = {
  'getting-started': [
    {
      id: 'gs1',
      title: 'Hackathon Starter Template',
      type: 'code',
      description: 'Production-ready starter template with authentication, database, and API setup.',
      uploader: { name: 'Sarah Chen', avatar: 'SC', verified: true },
      upvotes: 1243,
      downloads: 5678,
      views: 12453,
      tags: ['Template', 'Starter', 'Full-Stack'],
    },
    {
      id: 'gs2',
      title: 'Complete Hackathon Guide',
      type: 'tutorial',
      description: 'Step-by-step guide from ideation to final presentation.',
      uploader: { name: 'Alex Kumar', avatar: 'AK', verified: true },
      upvotes: 892,
      downloads: 3421,
      views: 8934,
      tags: ['Tutorial', 'Guide', 'Tips'],
    },
    {
      id: 'gs3',
      title: 'Project Idea Generator',
      type: 'docs',
      description: 'Collection of 100+ hackathon project ideas with implementation guides.',
      uploader: { name: 'Emma Wilson', avatar: 'EW', verified: true },
      upvotes: 734,
      downloads: 2891,
      views: 6123,
      tags: ['Ideas', 'Brainstorm', 'Planning'],
    },
    {
      id: 'gs4',
      title: 'Git Workflow for Teams',
      type: 'tutorial',
      description: 'Master Git collaboration for hackathon teams in 30 minutes.',
      uploader: { name: 'John Doe', avatar: 'JD', verified: false },
      upvotes: 567,
      downloads: 2103,
      views: 4567,
      tags: ['Git', 'Collaboration', 'Teams'],
    },
    {
      id: 'gs5',
      title: 'API Integration Boilerplate',
      type: 'code',
      description: 'Ready-to-use API integrations for popular services.',
      uploader: { name: 'Maria Rodriguez', avatar: 'MR', verified: true },
      upvotes: 456,
      downloads: 1567,
      views: 3421,
      tags: ['API', 'Integration', 'Backend'],
    },
  ],
  'ai-ml': [
    {
      id: 'ai1',
      title: 'Pre-trained Model Library',
      type: 'code',
      description: 'Collection of pre-trained models for quick prototyping.',
      uploader: { name: 'Michael Chen', avatar: 'MC', verified: true },
      upvotes: 2014,
      downloads: 7823,
      views: 15234,
      tags: ['Models', 'Pre-trained', 'TensorFlow'],
    },
    {
      id: 'ai2',
      title: 'ML Pipeline Template',
      type: 'code',
      description: 'End-to-end ML pipeline from data prep to deployment.',
      uploader: { name: 'Sarah Anderson', avatar: 'SA', verified: true },
      upvotes: 1543,
      downloads: 5432,
      views: 11234,
      tags: ['Pipeline', 'MLOps', 'Production'],
    },
    {
      id: 'ai3',
      title: 'Computer Vision Toolkit',
      type: 'tutorial',
      description: 'Complete guide to building CV applications.',
      uploader: { name: 'David Lee', avatar: 'DL', verified: true },
      upvotes: 1234,
      downloads: 4321,
      views: 9876,
      tags: ['CV', 'Image Processing', 'OpenCV'],
    },
  ],
  'web-dev': [
    {
      id: 'wd1',
      title: 'Modern React Starter',
      type: 'code',
      description: 'React app with TypeScript, routing, and state management.',
      uploader: { name: 'Lisa Wang', avatar: 'LW', verified: true },
      upvotes: 1876,
      downloads: 6543,
      views: 13456,
      tags: ['React', 'TypeScript', 'Redux'],
    },
    {
      id: 'wd2',
      title: 'Node.js API Boilerplate',
      type: 'code',
      description: 'Scalable Node.js backend with authentication and database.',
      uploader: { name: 'James Brown', avatar: 'JB', verified: true },
      upvotes: 1432,
      downloads: 5123,
      views: 10234,
      tags: ['Node.js', 'Express', 'API'],
    },
    {
      id: 'wd3',
      title: 'Full-Stack Deployment Guide',
      type: 'tutorial',
      description: 'Deploy your app to production in 10 steps.',
      uploader: { name: 'Rachel Green', avatar: 'RG', verified: true },
      upvotes: 987,
      downloads: 3456,
      views: 7654,
      tags: ['Deployment', 'DevOps', 'Cloud'],
    },
  ],
  'design': [
    {
      id: 'd1',
      title: 'Premium UI Kit',
      type: 'design',
      description: 'Modern UI components with dark mode support.',
      uploader: { name: 'Sophie Turner', avatar: 'ST', verified: true },
      upvotes: 2345,
      downloads: 8765,
      views: 16789,
      tags: ['UI Kit', 'Figma', 'Components'],
    },
    {
      id: 'd2',
      title: 'Icon Library Pro',
      type: 'design',
      description: '1000+ customizable icons for your projects.',
      uploader: { name: 'Chris Evans', avatar: 'CE', verified: true },
      upvotes: 1654,
      downloads: 6234,
      views: 12345,
      tags: ['Icons', 'SVG', 'Design'],
    },
    {
      id: 'd3',
      title: 'Color Palette Generator',
      type: 'docs',
      description: 'Create beautiful color schemes for your UI.',
      uploader: { name: 'Anna Smith', avatar: 'AS', verified: false },
      upvotes: 876,
      downloads: 3210,
      views: 6543,
      tags: ['Colors', 'Themes', 'Palette'],
    },
  ],
};

const CollectionDetailScreen: React.FC<CollectionDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { collectionId } = route.params;
  const { isDarkMode } = useThemeStore();
  const [isFollowing, setIsFollowing] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'recent' | 'downloads'>('popular');

  const collection = COLLECTION_DETAILS[collectionId];
  const resources = COLLECTION_RESOURCES[collectionId] || [];

  if (!collection) {
    return (
      <SafeAreaView
        className={`flex-1 items-center justify-center ${
          isDarkMode ? 'bg-slate-950' : 'bg-white'
        }`}
      >
        <Text className={isDarkMode ? 'text-white' : 'text-slate-900'}>
          Collection not found
        </Text>
      </SafeAreaView>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this curated collection: ${collection.title}`,
        title: collection.title,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleResourcePress = (resourceId: string) => {
    navigation.navigate('ResourceDetail', { resourceId });
  };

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

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={['top']}
    >
      {/* Header */}
      <View
        className={`flex-row items-center justify-between px-6 py-4 border-b ${
          isDarkMode ? 'border-slate-800' : 'border-slate-100'
        }`}
      >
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
            onPress={handleShare}
            className={`w-10 h-10 rounded-full items-center justify-center ${
              isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
            }`}
          >
            <Share2 size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Collection Hero */}
        <Animated.View entering={FadeInUp.duration(400)} className="px-6 py-8">
          {/* Icon & Title */}
          <View className="items-center mb-6">
            <View className="w-24 h-24 bg-blue-600 rounded-[32px] items-center justify-center shadow-xl shadow-blue-600/30 mb-4">
              <Text className="text-5xl">{collection.icon}</Text>
            </View>

            <Text
              className={`text-3xl font-black text-center mb-2 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {collection.title}
            </Text>

            <Text
              className={`text-base text-center leading-6 mb-4 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {collection.longDescription}
            </Text>
          </View>

          {/* Stats & Actions */}
          <View
            className={`flex-row items-center justify-center gap-8 mb-6 p-5 rounded-[32px] border ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-slate-50 border-slate-100'
            }`}
          >
            <View className="items-center">
              <Text
                className={`text-2xl font-black ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {collection.resourceCount}
              </Text>
              <Text
                className={`text-xs font-medium ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Resources
              </Text>
            </View>

            <View
              className={`w-[1px] h-12 ${
                isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
              }`}
            />

            <View className="items-center">
              <Text
                className={`text-2xl font-black ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {collection.followers.toLocaleString()}
              </Text>
              <Text
                className={`text-xs font-medium ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Followers
              </Text>
            </View>
          </View>

          {/* Follow Button */}
          <TouchableOpacity
            onPress={() => setIsFollowing(!isFollowing)}
            className={`flex-row items-center justify-center py-4 rounded-2xl ${
              isFollowing
                ? isDarkMode
                  ? 'bg-slate-900 border-2 border-slate-800'
                  : 'bg-slate-50 border-2 border-slate-200'
                : 'bg-blue-600 shadow-lg shadow-blue-600/30'
            }`}
          >
            {isFollowing ? (
              <StarOff size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            ) : (
              <Star size={20} color="#ffffff" />
            )}
            <Text
              className={`font-bold ml-2 ${
                isFollowing
                  ? isDarkMode
                    ? 'text-slate-300'
                    : 'text-slate-700'
                  : 'text-white'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow Collection'}
            </Text>
          </TouchableOpacity>

          {/* Curator Info */}
          <View className="flex-row items-center justify-center mt-6">
            <View className="w-10 h-10 bg-blue-600 rounded-full items-center justify-center mr-3">
              <Text className="text-white font-bold">
                {collection.curator.avatar}
              </Text>
            </View>
            <View>
              <View className="flex-row items-center">
                <Text
                  className={`font-bold ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {collection.curator.name}
                </Text>
                {collection.curator.verified && (
                  <View className="w-5 h-5 bg-blue-600 rounded-full items-center justify-center ml-2">
                    <Text className="text-white text-xs font-bold">✓</Text>
                  </View>
                )}
              </View>
              <Text
                className={`text-xs ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Curated by • Updated{' '}
                {new Date(collection.lastUpdated).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </Text>
            </View>
          </View>

          {/* Tags */}
          <View className="flex-row flex-wrap justify-center gap-2 mt-6">
            {collection.tags.map((tag: string) => (
              <View
                key={tag}
                className={`px-4 py-2 rounded-full border ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800'
                    : 'bg-white border-slate-100'
                }`}
              >
                <Text
                  className={`text-sm font-bold ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  #{tag}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Sort Options */}
        <View className="px-6 mb-4">
          <View className="flex-row items-center justify-between">
            <Text
              className={`text-lg font-black ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Resources ({resources.length})
            </Text>

            <View className="flex-row gap-2">
              {(['popular', 'recent', 'downloads'] as const).map((sort) => (
                <TouchableOpacity
                  key={sort}
                  onPress={() => setSortBy(sort)}
                  className={`px-3 py-2 rounded-xl ${
                    sortBy === sort
                      ? 'bg-blue-600'
                      : isDarkMode
                      ? 'bg-slate-900'
                      : 'bg-slate-50'
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${
                      sortBy === sort
                        ? 'text-white'
                        : isDarkMode
                        ? 'text-slate-400'
                        : 'text-slate-500'
                    }`}
                  >
                    {sort === 'popular'
                      ? '🔥 Popular'
                      : sort === 'recent'
                      ? '🆕 Recent'
                      : '⬇️ Downloads'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Resources List */}
        <View className="px-6 pb-24">
          {resources.map((resource, index) => {
            const TypeIcon = getTypeIcon(resource.type);

            return (
              <Animated.View
                key={resource.id}
                entering={FadeInDown.delay(index * 50)}
              >
                <TouchableOpacity
                  onPress={() => handleResourcePress(resource.id)}
                  className={`mb-4 p-5 rounded-[32px] border ${
                    isDarkMode
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-100 shadow-lg shadow-slate-200/40'
                  }`}
                >
                  {/* Header */}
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
                      <Text
                        className={`text-sm ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}
                        numberOfLines={2}
                      >
                        {resource.description}
                      </Text>
                    </View>
                    {resource.uploader.verified && (
                      <View className="w-6 h-6 bg-blue-600 rounded-full items-center justify-center">
                        <Text className="text-white text-xs font-bold">✓</Text>
                      </View>
                    )}
                  </View>

                  {/* Tags */}
                  <View className="flex-row flex-wrap gap-2 mb-3">
                    {resource.tags.map((tag: string) => (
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

                  {/* Stats */}
                  <View
                    className={`flex-row items-center justify-between pt-3 border-t ${
                      isDarkMode ? 'border-slate-800' : 'border-slate-100'
                    }`}
                  >
                    <View className="flex-row items-center gap-4">
                      <View className="flex-row items-center">
                        <ThumbsUp
                          size={14}
                          color={isDarkMode ? '#94a3b8' : '#64748b'}
                        />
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
                        <Download
                          size={14}
                          color={isDarkMode ? '#94a3b8' : '#64748b'}
                        />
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
                      <View className="flex-row items-center">
                        <Eye
                          size={14}
                          color={isDarkMode ? '#94a3b8' : '#64748b'}
                        />
                        <Text
                          className={`text-sm font-bold ml-1 ${
                            isDarkMode ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          {resource.views >= 1000
                            ? `${(resource.views / 1000).toFixed(1)}K`
                            : resource.views}
                        </Text>
                      </View>
                    </View>

                    <View className="px-3 py-1.5 bg-blue-600 rounded-xl">
                      <Text className="text-white font-bold text-xs">
                        View
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CollectionDetailScreen;
