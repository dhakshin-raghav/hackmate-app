import React, { useCallback, useEffect, useState } from 'react';
import { Image, Linking, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ArrowLeft, ExternalLink, Heart, MessageCircle, Send, Sparkles, UserCircle2 } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { resourcesApi } from '../../services/resourcesApi';
import { Resource } from '../../types/api';
import { useToastStore } from '../../stores/toastStore';

interface ResourceDetailScreenProps {
  route: {
    params: {
      resourceId: string;
    };
  };
  navigation: any;
}

const ResourceDetailScreen: React.FC<ResourceDetailScreenProps> = ({ route, navigation }) => {
  const { resourceId } = route.params;
  const { isDarkMode } = useThemeStore();
  const { push } = useToastStore();
  const [resource, setResource] = useState<Resource | null>(null);
  const [comment, setComment] = useState('');

  const load = useCallback(async () => {
    const data = await resourcesApi.detail(resourceId);
    setResource(data);
  }, [resourceId]);

  useEffect(() => {
    load().catch(() => undefined);
  }, [load]);

  const onLike = async () => {
    try {
      await resourcesApi.toggleLike(resourceId);
      await load();
    } catch (error) {
      push({ type: 'error', title: 'Could not update like', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  const onComment = async () => {
    if (!comment.trim()) return;
    try {
      await resourcesApi.addComment(resourceId, comment.trim());
      setComment('');
      await load();
      push({ type: 'success', title: 'Comment posted', description: 'Your feedback has been added.' });
    } catch (error) {
      push({ type: 'error', title: 'Could not add comment', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  const extractDomain = (input: string) => {
    const clean = input.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '');
    return clean.split('/')[0] || clean;
  };

  const getResourceImage = (input: string) => {
    const hostname = extractDomain(input);
    return `https://logo.clearbit.com/${hostname}`;
  };

  const getInitials = (value: string) =>
    value
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('');

  const formatTimeAgo = (value: string) => {
    const createdAt = new Date(value);
    const diffMs = Date.now() - createdAt.getTime();
    const minutes = Math.max(1, Math.floor(diffMs / 60000));

    if (minutes < 60) {
      return `${minutes}m ago`;
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
      return `${hours}h ago`;
    }

    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const previewImage = getResourceImage(resource?.url ?? 'https://hackmate.app');
  const domainLabel = extractDomain(resource?.url ?? '');

  if (!resource) {
    return (
      <SafeAreaView className={`flex-1 items-center justify-center ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`}>
        <Text className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Loading resource...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <View className="px-5 py-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className={`h-11 w-11 items-center justify-center rounded-2xl ${isDarkMode ? 'bg-[#16213a]' : 'bg-white shadow-sm'}`}
        >
          <ArrowLeft size={20} color={isDarkMode ? '#ffffff' : '#0f172a'} />
        </TouchableOpacity>

        <View className="items-center">
          <Text className={`text-sm font-bold uppercase tracking-[0.3px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Resource Detail
          </Text>
          <Text className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            Community pick
          </Text>
        </View>

        <TouchableOpacity
          onPress={onLike}
          className={`h-11 w-11 items-center justify-center rounded-2xl ${isDarkMode ? 'bg-[#16213a]' : 'bg-white shadow-sm'}`}
        >
          <Heart size={18} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(260)} className={`overflow-hidden rounded-[32px] border ${isDarkMode ? 'border-white/5 bg-[#16213a]' : 'border-slate-200 bg-white shadow-sm'}`}>
          <View className="relative h-52 overflow-hidden">
            <Image source={{ uri: previewImage }} className="h-full w-full" resizeMode="cover" />
            <View className="absolute inset-0 bg-black/20" />
            <View className="absolute bottom-4 left-4 right-4 flex-row items-end justify-between gap-3">
              <View className="max-w-[78%] rounded-3xl bg-black/45 px-4 py-3 backdrop-blur-md">
                <Text className="text-xs font-bold uppercase tracking-[0.4px] text-slate-200">Featured link</Text>
                <Text className="mt-1 text-lg font-black text-white" numberOfLines={2}>
                  {resource.title}
                </Text>
              </View>
              <View className="rounded-2xl bg-white/90 px-3 py-2">
                <Text className="text-[10px] font-black uppercase tracking-[0.35px] text-slate-500">{domainLabel || 'Resource'}</Text>
              </View>
            </View>
          </View>

          <View className="px-5 pb-5 pt-4">
            <View className="flex-row items-center justify-between gap-4">
              <View className="flex-1">
                <Text className={`text-2xl font-black leading-8 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {resource.title}
                </Text>
                <Text className={`mt-2 text-[15px] leading-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {resource.description}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => Linking.openURL(resource.url).catch(() => undefined)}
                className="items-center justify-center rounded-2xl bg-blue-600 px-4 py-3"
              >
                <ExternalLink size={16} color="#ffffff" />
                <Text className="mt-1 text-[11px] font-bold text-white">Open</Text>
              </TouchableOpacity>
            </View>

            <View className="mt-5 flex-row flex-wrap gap-2">
              {resource.tags.map((tag) => (
                <View key={tag} className={`rounded-full px-3 py-1.5 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
                  <Text className={`text-xs font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{tag}</Text>
                </View>
              ))}
            </View>

            <View className={`mt-5 flex-row items-center justify-between rounded-3xl px-4 py-4 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-50'}`}>
              <View className="flex-row items-center gap-2">
                <View className="h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                  <Text className="text-sm font-black text-white">
                    {getInitials((resource.createdBy?.name as string) || 'Community') || 'C'}
                  </Text>
                </View>
                <View>
                  <Text className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {(resource.createdBy?.name as string) || 'Community contributor'}
                  </Text>
                  <Text className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                    Shared for builders, learners, and teams
                  </Text>
                </View>
              </View>

              <View className="items-end">
                <View className="flex-row items-center gap-1">
                  <Heart size={14} color="#3b82f6" />
                  <Text className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {resource.likes.length}
                  </Text>
                </View>
                <View className="mt-1 flex-row items-center gap-1">
                  <MessageCircle size={14} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                  <Text className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                    {resource.comments.length} comments
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(80).duration(260)} className={`mt-5 rounded-[32px] border ${isDarkMode ? 'border-white/5 bg-[#16213a]' : 'border-slate-200 bg-white shadow-sm'}`}>
          <View className="px-5 pb-4 pt-5 flex-row items-center justify-between">
            <View>
              <Text className={`text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Comments
              </Text>
              <Text className={`mt-1 text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {resource.comments.length} conversations around this resource
              </Text>
            </View>

            <View className={`flex-row items-center gap-2 rounded-full px-3 py-2 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
              <Sparkles size={14} color="#3b82f6" />
              <Text className={`text-xs font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Top activity</Text>
            </View>
          </View>

          <View className="px-5 pb-2">
            <View className={`flex-row items-center rounded-[28px] border px-3 py-3 ${isDarkMode ? 'border-white/5 bg-[#0d1323]' : 'border-slate-200 bg-slate-50'}`}>
              <View className={`mr-3 h-10 w-10 items-center justify-center rounded-full ${isDarkMode ? 'bg-white/5' : 'bg-white'}`}>
                <UserCircle2 size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </View>
              <TextInput
                value={comment}
                onChangeText={setComment}
                placeholder="Write a public comment..."
                placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
                className={`flex-1 text-[15px] ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
                multiline
              />
              <TouchableOpacity
                onPress={onComment}
                className={`ml-3 h-11 w-11 items-center justify-center rounded-2xl ${comment.trim() ? 'bg-blue-600' : isDarkMode ? 'bg-white/5' : 'bg-slate-200'}`}
                disabled={!comment.trim()}
              >
                <Send size={16} color={comment.trim() ? '#ffffff' : isDarkMode ? '#64748b' : '#94a3b8'} />
              </TouchableOpacity>
            </View>
          </View>

          <View className="px-2 pb-4 pt-2">
            {resource.comments.length === 0 ? (
              <View className="px-5 py-8 items-center">
                <MessageCircle size={28} color={isDarkMode ? '#64748b' : '#94a3b8'} />
                <Text className={`mt-3 text-center text-base font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  No comments yet
                </Text>
                <Text className={`mt-1 text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Be the first to share a note, tip, or question.
                </Text>
              </View>
            ) : (
              resource.comments.map((item, index) => {
                const commenterName = (item.user?.name as string) || 'Community member';
                const initials = getInitials(commenterName) || 'M';

                return (
                  <Animated.View
                    key={item._id}
                    entering={FadeInDown.delay(40 + index * 35).duration(220)}
                    className="px-3 pb-3"
                  >
                    <View className={`rounded-[28px] border px-4 py-4 ${isDarkMode ? 'border-white/5 bg-[#0d1323]' : 'border-slate-100 bg-white'}`}>
                      <View className="flex-row items-start gap-3">
                        <View className="h-11 w-11 items-center justify-center rounded-full bg-blue-600">
                          <Text className="text-sm font-black text-white">{initials}</Text>
                        </View>

                        <View className="flex-1">
                          <View className="flex-row items-center justify-between gap-3">
                            <Text className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`} numberOfLines={1}>
                              {commenterName}
                            </Text>
                            <Text className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                              {formatTimeAgo(item.createdAt)}
                            </Text>
                          </View>

                          <Text className={`mt-2 text-[15px] leading-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                            {item.text}
                          </Text>

                          <View className="mt-3 flex-row items-center gap-4">
                            <TouchableOpacity className="flex-row items-center gap-1">
                              <Heart size={13} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                              <Text className={`text-xs font-semibold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                Like
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity className="flex-row items-center gap-1">
                              <MessageCircle size={13} color={isDarkMode ? '#94a3b8' : '#64748b'} />
                              <Text className={`text-xs font-semibold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                Reply
                              </Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    </View>
                  </Animated.View>
                );
              })
            )}
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ResourceDetailScreen;
