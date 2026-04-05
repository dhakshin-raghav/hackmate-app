import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  ActivityIndicator,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { ArrowLeft, Clock3, Loader2, MessageCircle, Paperclip, RefreshCw, Send, ShieldCheck, Smile, Trash2, Users } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { useToastStore } from '../../stores/toastStore';
import { teamsApi } from '../../services/teamsApi';
import { TeamChatMessage, TeamChatMessagesResponse } from '../../types/api';

interface ChatScreenProps {
  route: {
    params: {
      conversationId?: string;
      teamId?: string;
      teamName?: string;
      hackathonTitle?: string;
      userId?: string;
      userName?: string;
    };
  };
  navigation: any;
}

type ChatItem = {
  _id: string;
  message: string;
  createdAt: string;
  sender?: {
    _id?: string;
    id?: string;
    name?: string;
    profilePicture?: string | null;
  };
  senderId?: string;
  isSending?: boolean;
};

const legacyMessages: ChatItem[] = [
  {
    _id: 'm1',
    message: 'Hey! I saw your teammate request for the Google AI Challenge',
    createdAt: '2026-01-01T10:30:00.000Z',
    senderId: 'u1',
    sender: { _id: 'u1', name: 'Sarah Chen' },
  },
  {
    _id: 'm2',
    message: 'Hi! Yes, we\'re looking for someone with ML experience',
    createdAt: '2026-01-01T10:32:00.000Z',
    senderId: 'current',
    sender: { _id: 'current', name: 'You' },
  },
  {
    _id: 'm3',
    message: 'Perfect! I\'ve been working with TensorFlow for about 2 years now',
    createdAt: '2026-01-01T10:33:00.000Z',
    senderId: 'u1',
    sender: { _id: 'u1', name: 'Sarah Chen' },
  },
  {
    _id: 'm4',
    message: 'Would love to discuss the project in detail',
    createdAt: '2026-01-01T10:33:30.000Z',
    senderId: 'u1',
    sender: { _id: 'u1', name: 'Sarah Chen' },
  },
  {
    _id: 'm5',
    message: 'That\'s great! We\'re building an accessibility tool using computer vision',
    createdAt: '2026-01-01T10:35:00.000Z',
    senderId: 'current',
    sender: { _id: 'current', name: 'You' },
  },
  {
    _id: 'm6',
    message: 'Can we schedule a call tomorrow?',
    createdAt: '2026-01-01T10:35:30.000Z',
    senderId: 'current',
    sender: { _id: 'current', name: 'You' },
  },
];

const getMessageCollection = (response: TeamChatMessagesResponse | undefined | null) => {
  if (!response) {
    return [] as TeamChatMessage[];
  }

  return response.items ?? response.messages ?? [];
};

const getParticipantId = (participant: TeamChatMessage['sender']) => {
  if (!participant) {
    return undefined;
  }

  return participant._id ?? participant.id ?? undefined;
};

const getMessageText = (item: TeamChatMessage | ChatItem) => {
  if ('message' in item) {
    return item.message ?? '';
  }

  return '';
};

const getSenderName = (item: TeamChatMessage | ChatItem, isOwn: boolean) => {
  if ('sender' in item && item.sender?.name) {
    return item.sender.name;
  }

  return isOwn ? 'You' : 'Team member';
};

const formatTime = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
};

const dedupeMessages = (messages: ChatItem[]) => {
  const seen = new Set<string>();

  return messages.filter((item) => {
    if (seen.has(item._id)) {
      return false;
    }

    seen.add(item._id);
    return true;
  });
};

const ChatScreen: React.FC<ChatScreenProps> = ({ route, navigation }) => {
  const { teamId, teamName, hackathonTitle, userId, userName } = route.params;
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();
  const { push } = useToastStore();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatItem[]>(legacyMessages);
  const [isInitialLoading, setIsInitialLoading] = useState(Boolean(teamId));
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [offset, setOffset] = useState(0);
  const [latestAt, setLatestAt] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const flatListRef = useRef<FlatList<ChatItem>>(null);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isTeamChat = Boolean(teamId);
  const title = teamId ? teamName ?? 'Team Chat' : userName ?? 'Conversation';
  const subtitle = teamId
    ? hackathonTitle ?? 'Private team thread'
    : 'Direct message preview';
  const currentUserId = user?._id ?? user?.id;

  const normalizeBackendMessages = useCallback((response: TeamChatMessagesResponse, appendMode = false) => {
    const items = getMessageCollection(response).map<ChatItem>((item) => ({
      _id: item._id,
      message: item.message ?? item.text ?? '',
      createdAt: item.createdAt,
      sender: item.sender,
      senderId: item.senderId ?? getParticipantId(item.sender),
    }));

    setMessages((currentMessages) => {
      const merged = appendMode ? [...currentMessages, ...items] : items;
      return dedupeMessages(merged);
    });

    if (typeof response.hasNextPage === 'boolean') {
      setHasMore(response.hasNextPage);
    }

    const nextOffset = typeof response.offset === 'number' ? response.offset + items.length : items.length;
    setOffset(nextOffset);

    const candidateLatest = response.latestAt ?? items.at(-1)?.createdAt ?? null;
    if (candidateLatest) {
      setLatestAt(candidateLatest);
    }
  }, []);

  useEffect(() => {
    if (!isTeamChat) {
      setIsInitialLoading(false);
      return;
    }

    let mounted = true;

    const loadInitial = async () => {
      setIsInitialLoading(true);

      try {
        const response = await teamsApi.listChatMessages(teamId, { limit: 40, offset: 0 });

        if (!mounted) {
          return;
        }

        normalizeBackendMessages(response, false);
      } catch (error) {
        if (mounted) {
          push({
            type: 'error',
            title: 'Could not load chat',
            description: error instanceof Error ? error.message : 'Try again',
          });
        }
      } finally {
        if (mounted) {
          setIsInitialLoading(false);
        }
      }
    };

    loadInitial().catch(() => undefined);

    return () => {
      mounted = false;
    };
  }, [isTeamChat, normalizeBackendMessages, push, teamId]);

  useEffect(() => {
    if (!isTeamChat) {
      return undefined;
    }

    pollingRef.current = setInterval(() => {
      setRefreshTick((currentTick) => currentTick + 1);
    }, 12000);

    return () => {
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
        pollingRef.current = null;
      }
    };
  }, [isTeamChat]);

  useEffect(() => {
    if (!isTeamChat || isInitialLoading) {
      return;
    }

    let mounted = true;

    const loadRecent = async () => {
      setIsRefreshing(true);

      try {
        const response = await teamsApi.recentChatMessages(teamId!, latestAt ?? undefined);

        if (!mounted) {
          return;
        }

        const items = getMessageCollection(response).map<ChatItem>((item) => ({
          _id: item._id,
          message: item.message ?? item.text ?? '',
          createdAt: item.createdAt,
          sender: item.sender,
          senderId: item.senderId ?? getParticipantId(item.sender),
        }));

        if (items.length > 0) {
          setMessages((currentMessages) => dedupeMessages([...currentMessages, ...items]));
          setLatestAt(response.latestAt ?? items.at(-1)?.createdAt ?? latestAt);
          requestAnimationFrame(() => flatListRef.current?.scrollToEnd({ animated: true }));
        }
      } catch {
        // Silent polling failure keeps the chat usable.
      } finally {
        if (mounted) {
          setIsRefreshing(false);
        }
      }
    };

    loadRecent().catch(() => undefined);

    return () => {
      mounted = false;
    };
  }, [isTeamChat, latestAt, refreshTick, teamId, isInitialLoading]);

  useEffect(() => {
    requestAnimationFrame(() => {
      flatListRef.current?.scrollToEnd({ animated: false });
    });
  }, [messages.length]);

  const handleLoadMore = useCallback(async () => {
    if (!isTeamChat || !hasMore || isLoadingMore) {
      return;
    }

    setIsLoadingMore(true);

    try {
      const response = await teamsApi.listChatMessages(teamId!, { limit: 40, offset });
      normalizeBackendMessages(response, true);
    } catch (error) {
      push({
        type: 'error',
        title: 'Could not load older messages',
        description: error instanceof Error ? error.message : 'Try again',
      });
    } finally {
      setIsLoadingMore(false);
    }
  }, [hasMore, isLoadingMore, isTeamChat, normalizeBackendMessages, offset, push, teamId]);

  const handleSend = useCallback(async () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      return;
    }

    const temporaryMessage: ChatItem = {
      _id: `tmp-${Date.now()}`,
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
      sender: { _id: currentUserId, name: 'You' },
      senderId: currentUserId,
      isSending: true,
    };

    setMessage('');
    setMessages((currentMessages) => dedupeMessages([...currentMessages, temporaryMessage]));

    if (!isTeamChat) {
      setTimeout(() => {
        setMessages((currentMessages) =>
          currentMessages.map((item) =>
            item._id === temporaryMessage._id ? { ...item, isSending: false } : item
          )
        );
      }, 400);
      return;
    }

    setIsSending(true);

    try {
      const createdMessage = await teamsApi.sendChatMessage(teamId!, trimmedMessage);
      setMessages((currentMessages) =>
        dedupeMessages(
          currentMessages
            .filter((item) => item._id !== temporaryMessage._id)
            .concat({
              _id: createdMessage._id,
              message: createdMessage.message ?? createdMessage.text ?? '',
              createdAt: createdMessage.createdAt,
              sender: createdMessage.sender,
              senderId: createdMessage.senderId ?? getParticipantId(createdMessage.sender),
            })
        )
      );
      setLatestAt(createdMessage.createdAt);
      requestAnimationFrame(() => flatListRef.current?.scrollToEnd({ animated: true }));
    } catch (error) {
      setMessages((currentMessages) => currentMessages.filter((item) => item._id !== temporaryMessage._id));
      setMessage(trimmedMessage);
      push({
        type: 'error',
        title: 'Could not send message',
        description: error instanceof Error ? error.message : 'Try again',
      });
    } finally {
      setIsSending(false);
    }
  }, [currentUserId, isTeamChat, message, push, teamId]);

  const handleDelete = useCallback((messageId: string) => {
    if (!isTeamChat) {
      setMessages((currentMessages) => currentMessages.filter((item) => item._id !== messageId));
      return;
    }

    Alert.alert('Delete message?', 'This message will be removed for the whole team.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await teamsApi.deleteChatMessage(teamId!, messageId);
            setMessages((currentMessages) => currentMessages.filter((item) => item._id !== messageId));
            push({ type: 'success', title: 'Message deleted', description: 'The team thread has been updated.' });
          } catch (error) {
            push({
              type: 'error',
              title: 'Could not delete message',
              description: error instanceof Error ? error.message : 'Try again',
            });
          }
        },
      },
    ]);
  }, [isTeamChat, push, teamId]);

  const headerIcon = useMemo(() => (isTeamChat ? <Users size={18} color="#3b82f6" /> : <MessageCircle size={18} color="#3b82f6" />), [isTeamChat]);

  const renderMessage = ({ item, index }: { item: ChatItem; index: number }) => {
    const isOwn = Boolean(
      currentUserId && (item.senderId === currentUserId || item.sender?._id === currentUserId)
    );
    const visibleText = item.message?.trim() ?? '';
    const avatarText = getSenderName(item, isOwn)
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('');

    return (
      <Animated.View
        key={item._id}
        entering={index < 10 ? (isOwn ? FadeInUp.delay(index * 25) : FadeInDown.delay(index * 25)) : undefined}
        className={`mb-4 ${isOwn ? 'self-end items-end' : 'self-start items-start'}`}
      >
        <View className={`max-w-[84%] ${isOwn ? 'items-end' : 'items-start'}`}>
          {!isOwn && (
            <View className="mb-2 flex-row items-center gap-2">
              <View className={`h-7 w-7 items-center justify-center rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <Text className={`text-xs font-black ${isDarkMode ? 'text-slate-200' : 'text-slate-600'}`}>
                  {avatarText || 'M'}
                </Text>
              </View>
              <Text className={`text-xs font-semibold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {item.sender?.name ?? 'Team member'}
              </Text>
            </View>
          )}

          <View
            className={`rounded-[24px] px-4 py-3 shadow-sm ${
              isOwn
                ? 'bg-blue-600 rounded-br-md'
                : isDarkMode
                  ? 'bg-[#111c33] rounded-bl-md border border-white/5'
                  : 'bg-white rounded-bl-md border border-slate-100'
            } ${item.isSending ? 'opacity-85' : ''}`}
          >
            <Text
              className={`text-[15px] leading-6 ${
                isOwn ? 'text-white' : isDarkMode ? 'text-slate-100' : 'text-slate-900'
              }`}
            >
              {visibleText || ' '}
            </Text>

            <View className="mt-3 flex-row items-center justify-between gap-4">
              <Text className={`text-xs ${isOwn ? 'text-blue-100' : isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {item.isSending ? 'Sending...' : formatTime(item.createdAt)}
              </Text>

              {isOwn && isTeamChat && (
                <TouchableOpacity onPress={() => handleDelete(item._id)} className="flex-row items-center gap-1">
                  <Trash2 size={12} color="#ffffff" />
                  <Text className="text-xs font-semibold text-white">Delete</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#09111f]' : 'bg-[#eef3fb]'}`} edges={['top']}>
      <View className={`border-b px-5 pb-4 pt-3 ${isDarkMode ? 'border-white/5 bg-[#09111f]' : 'border-slate-100 bg-[#eef3fb]'}`}>
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className={`h-11 w-11 items-center justify-center rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-white shadow-sm'}`}
          >
            <ArrowLeft size={20} color={isDarkMode ? '#e2e8f0' : '#0f172a'} />
          </TouchableOpacity>

          <View className="flex-1 items-center px-4">
            <View className="mb-1 flex-row items-center gap-2">
              {headerIcon}
              <Text className={`text-[16px] font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`} numberOfLines={1}>
                {title}
              </Text>
            </View>
            <Text className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`} numberOfLines={1}>
              {subtitle}
            </Text>
          </View>

          <View className="flex-row items-center gap-2">
            {isTeamChat && (
              <View className={`h-11 w-11 items-center justify-center rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-white shadow-sm'}`}>
                <ShieldCheck size={18} color="#3b82f6" />
              </View>
            )}
            <TouchableOpacity
              onPress={() => {
                if (isTeamChat) {
                  setRefreshTick((currentTick) => currentTick + 1);
                }
              }}
              className={`h-11 w-11 items-center justify-center rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-white shadow-sm'}`}
            >
              {isRefreshing ? <Loader2 size={18} color="#3b82f6" /> : <RefreshCw size={18} color="#3b82f6" />}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1" keyboardVerticalOffset={0}>
        <View className="flex-1">
          {isInitialLoading ? (
            <View className="flex-1 items-center justify-center px-6">
              <View className={`h-16 w-16 items-center justify-center rounded-3xl ${isDarkMode ? 'bg-white/5' : 'bg-white'}`}>
                <ActivityIndicator color="#3b82f6" />
              </View>
              <Text className={`mt-4 text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Loading conversation
              </Text>
              <Text className={`mt-2 text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Pulling the latest thread into view.
              </Text>
            </View>
          ) : messages.length === 0 ? (
            <View className="flex-1 items-center justify-center px-8">
              <View className={`mb-5 h-20 w-20 items-center justify-center rounded-[28px] ${isDarkMode ? 'bg-white/5' : 'bg-white shadow-sm'}`}>
                <MessageCircle size={34} color="#3b82f6" />
              </View>
              <Text className={`text-center text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Start the thread
              </Text>
              <Text className={`mt-3 text-center text-base leading-6 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {isTeamChat
                  ? 'Share updates, coordinate tasks, and keep the entire team aligned in one focused thread.'
                  : 'This direct conversation is ready for quick back-and-forth planning.'}
              </Text>
            </View>
          ) : (
            <FlatList
              ref={flatListRef}
              data={messages}
              keyExtractor={(item) => item._id}
              renderItem={renderMessage}
              contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 18, paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={
                hasMore ? (
                  <TouchableOpacity
                    onPress={handleLoadMore}
                    disabled={isLoadingMore}
                    className={`mb-4 flex-row items-center justify-center rounded-2xl border px-4 py-3 ${
                      isDarkMode ? 'border-white/5 bg-white/5' : 'border-slate-100 bg-white'
                    }`}
                  >
                    {isLoadingMore ? (
                      <ActivityIndicator color="#3b82f6" />
                    ) : (
                      <Clock3 size={16} color="#3b82f6" />
                    )}
                    <Text className="ml-2 text-sm font-semibold text-blue-600">
                      {isLoadingMore ? 'Loading older messages' : 'Load earlier messages'}
                    </Text>
                  </TouchableOpacity>
                ) : null
              }
            />
          )}
        </View>

        <View className={`border-t px-4 pb-4 pt-3 ${isDarkMode ? 'border-white/5 bg-[#09111f]' : 'border-slate-100 bg-[#eef3fb]'}`}>
          <View className={`rounded-[28px] border px-3 py-2 ${isDarkMode ? 'border-white/5 bg-[#111c33]' : 'border-slate-100 bg-white shadow-sm'}`}>
            <View className="flex-row items-end gap-2">
              <TouchableOpacity className={`mb-1 h-10 w-10 items-center justify-center rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
                <Smile size={18} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>

              <View className="flex-1">
                <TextInput
                  placeholder={isTeamChat ? 'Write to your team...' : 'Type a message...'}
                  placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
                  value={message}
                  onChangeText={setMessage}
                  multiline
                  className={`min-h-[48px] max-h-28 rounded-2xl px-3 py-3 text-[15px] ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
                />
              </View>

              <TouchableOpacity className={`mb-1 h-10 w-10 items-center justify-center rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
                <Paperclip size={18} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSend}
                disabled={!message.trim() || isSending}
                className={`mb-1 h-11 w-11 items-center justify-center rounded-2xl ${message.trim() && !isSending ? 'bg-blue-600' : isDarkMode ? 'bg-white/5' : 'bg-slate-100'}`}
              >
                {isSending ? <Loader2 size={18} color="#ffffff" /> : <Send size={18} color={message.trim() ? '#ffffff' : isDarkMode ? '#475569' : '#94a3b8'} />}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;
