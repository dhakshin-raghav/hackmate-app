import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Download,
  Share2,
  Heart,
  Eye,
  Calendar,
  ExternalLink,
  User,
  Tag,
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from '../../components/common/Button';

interface ResourceDetailScreenProps {
  route: {
    params: {
      resourceId: string;
    };
  };
  navigation: any;
}

// Mock data - in real app, fetch from store or API
const mockResource = {
  id: '1',
  title: 'Complete Guide to React Native Animation',
  description:
    'A comprehensive guide covering all aspects of animations in React Native, including Animated API, Reanimated, and best practices for performance optimization.',
  type: 'Document' as const,
  author: {
    id: '1',
    name: 'Sarah Anderson',
    avatar: 'SA',
    college: 'Stanford University',
  },
  category: 'Mobile Development',
  tags: ['React Native', 'Animation', 'Performance', 'UI/UX'],
  fileUrl: 'https://example.com/resource.pdf',
  externalUrl: 'https://example.com/guide',
  views: 2534,
  likes: 342,
  downloads: 876,
  createdAt: '2026-01-15',
  updatedAt: '2026-02-10',
  content: `
# Introduction to React Native Animations

Animations are a crucial part of modern mobile applications. They provide visual feedback, guide user attention, and create delightful user experiences.

## Why Animations Matter

1. **User Engagement**: Smooth animations keep users engaged
2. **Visual Feedback**: Confirm user actions
3. **Professional Polish**: Separate good apps from great apps

## Core Concepts

### Animated API
The built-in Animated API provides basic animation capabilities...

### Reanimated
For more complex animations, Reanimated offers better performance...

### Best Practices
- Keep animations under 300ms
- Use native driver when possible
- Avoid animating layout properties
- Test on actual devices

## Getting Started

First, install the required dependencies:
\`\`\`bash
npm install react-native-reanimated
\`\`\`

Then, configure your app following the official documentation...
  `,
};

const ResourceDetailScreen: React.FC<ResourceDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { resourceId: _resourceId } = route.params;
  const { isDarkMode } = useThemeStore();
  const [isLiked, setIsLiked] = useState(false);

  const resource = mockResource; // In real app, fetch by ID

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this resource: ${resource.title}`,
        title: resource.title,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleDownload = () => {
    if (resource.fileUrl) {
      Linking.openURL(resource.fileUrl);
    }
  };

  const handleExternalLink = () => {
    if (resource.externalUrl) {
      Linking.openURL(resource.externalUrl);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Code':
        return { bg: 'bg-blue-100', text: 'text-blue-700' };
      case 'Design':
        return { bg: 'bg-purple-100', text: 'text-purple-700' };
      case 'Video':
        return { bg: 'bg-red-100', text: 'text-red-700' };
      default:
        return { bg: 'bg-green-100', text: 'text-green-700' };
    }
  };

  const typeColors = getTypeColor(resource.type);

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
            onPress={() => setIsLiked(!isLiked)}
            className={`w-10 h-10 rounded-full items-center justify-center ${
              isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
            }`}
          >
            <Heart
              size={20}
              color={isLiked ? '#ef4444' : isDarkMode ? '#94a3b8' : '#64748b'}
              fill={isLiked ? '#ef4444' : 'transparent'}
            />
          </TouchableOpacity>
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

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Resource Info */}
        <View className="px-6 py-6">
          {/* Type Badge */}
          <Animated.View entering={FadeInDown.delay(100)}>
            <View className={`self-start px-4 py-2 rounded-xl ${typeColors.bg} mb-4`}>
              <Text className={`font-bold text-sm ${typeColors.text}`}>
                📄 {resource.type}
              </Text>
            </View>
          </Animated.View>

          {/* Title */}
          <Animated.Text
            entering={FadeInDown.delay(200)}
            className={`text-3xl font-black leading-tight mb-4 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {resource.title}
          </Animated.Text>

          {/* Stats */}
          <Animated.View
            entering={FadeInDown.delay(300)}
            className="flex-row items-center gap-4 mb-6"
          >
            <StatBadge icon={Eye} value={resource.views} isDarkMode={isDarkMode} />
            <StatBadge icon={Heart} value={resource.likes} isDarkMode={isDarkMode} />
            <StatBadge icon={Download} value={resource.downloads} isDarkMode={isDarkMode} />
          </Animated.View>

          {/* Author Card */}
          <Animated.View entering={FadeInDown.delay(400)}>
            <TouchableOpacity
              className={`flex-row items-center p-4 rounded-2xl border mb-6 ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-slate-50 border-slate-100'
              }`}
            >
              <View className="w-12 h-12 bg-blue-600 rounded-full items-center justify-center">
                <Text className="text-white font-black text-lg">
                  {resource.author.avatar}
                </Text>
              </View>
              <View className="flex-1 ml-3">
                <Text
                  className={`font-bold text-base ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {resource.author.name}
                </Text>
                <Text
                  className={`text-sm ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {resource.author.college}
                </Text>
              </View>
              <User size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            </TouchableOpacity>
          </Animated.View>

          {/* Description */}
          <Animated.View entering={FadeInDown.delay(500)} className="mb-6">
            <Text
              className={`text-sm font-bold uppercase tracking-wider mb-3 ${
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              About
            </Text>
            <Text
              className={`text-base leading-7 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {resource.description}
            </Text>
          </Animated.View>

          {/* Tags */}
          <Animated.View entering={FadeInDown.delay(600)} className="mb-6">
            <Text
              className={`text-sm font-bold uppercase tracking-wider mb-3 ${
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              Tags
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {resource.tags.map((tag) => (
                <View
                  key={tag}
                  className={`px-4 py-2 rounded-full border ${
                    isDarkMode
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-slate-50 border-slate-100'
                  }`}
                >
                  <Text
                    className={`font-bold text-sm ${
                      isDarkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    #{tag}
                  </Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Metadata */}
          <Animated.View entering={FadeInDown.delay(700)} className="mb-6">
            <View
              className={`p-4 rounded-2xl border ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-slate-50 border-slate-100'
              }`}
            >
              <MetaRow
                icon={Calendar}
                label="Published"
                value={new Date(resource.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
                isDarkMode={isDarkMode}
              />
              <MetaRow
                icon={Calendar}
                label="Last Updated"
                value={new Date(resource.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
                isDarkMode={isDarkMode}
              />
              <MetaRow
                icon={Tag}
                label="Category"
                value={resource.category}
                isDarkMode={isDarkMode}
                isLast
              />
            </View>
          </Animated.View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View
        className={`absolute bottom-0 left-0 right-0 p-6 border-t ${
          isDarkMode
            ? 'bg-slate-950 border-slate-800'
            : 'bg-white border-slate-100'
        }`}
      >
        <View className="flex-row gap-3">
          {resource.externalUrl && (
            <Button
              title="View Online"
              onPress={handleExternalLink}
              variant="outline"
              className="flex-1"
            >
              <View className="flex-row items-center">
                <Text
                  className={`font-bold ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  View Online
                </Text>
                <ExternalLink
                  size={16}
                  color={isDarkMode ? '#ffffff' : '#0f172a'}
                  style={{ marginLeft: 8 }}
                />
              </View>
            </Button>
          )}
          <Button
            title="Download"
            onPress={handleDownload}
            className="flex-1"
          >
            <View className="flex-row items-center">
              <Download size={16} color="#ffffff" style={{ marginRight: 8 }} />
              <Text className="text-white font-bold">Download</Text>
            </View>
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Sub-components
interface StatBadgeProps {
  icon: any;
  value: number;
  isDarkMode: boolean;
}

const StatBadge: React.FC<StatBadgeProps> = ({ icon: Icon, value, isDarkMode }) => (
  <View className="flex-row items-center">
    <Icon size={16} color={isDarkMode ? '#94a3b8' : '#64748b'} />
    <Text
      className={`font-bold text-sm ml-1 ${
        isDarkMode ? 'text-slate-400' : 'text-slate-500'
      }`}
    >
      {value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value}
    </Text>
  </View>
);

interface MetaRowProps {
  icon: any;
  label: string;
  value: string;
  isDarkMode: boolean;
  isLast?: boolean;
}

const MetaRow: React.FC<MetaRowProps> = ({
  icon: Icon,
  label,
  value,
  isDarkMode,
  isLast = false,
}) => (
  <View
    className={`flex-row items-center py-3 ${
      !isLast
        ? `border-b ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`
        : ''
    }`}
  >
    <Icon size={16} color={isDarkMode ? '#94a3b8' : '#64748b'} />
    <Text
      className={`flex-1 ml-3 font-medium ${
        isDarkMode ? 'text-slate-400' : 'text-slate-500'
      }`}
    >
      {label}
    </Text>
    <Text
      className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
    >
      {value}
    </Text>
  </View>
);

export default ResourceDetailScreen;
