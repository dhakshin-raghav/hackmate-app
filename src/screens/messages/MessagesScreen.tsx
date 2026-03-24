import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Search, Edit, MessageCircle } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';

interface MessagesScreenProps {
  navigation: any;
}

const mockConversations = [
  {
    id: 'c1',
    user: { id: 'u1', name: 'Sarah Chen', avatar: 'SC' },
    lastMessage: 'Sounds good! Let me know when you\'re ready to start.',
    timestamp: '2m ago',
    unreadCount: 2,
  },
  {
    id: 'c2',
    user: { id: 'u2', name: 'Alex Kumar', avatar: 'AK' },
    lastMessage: 'I\'ve pushed the latest changes to GitHub',
    timestamp: '1h ago',
    unreadCount: 0,
  },
  {
    id: 'c3',
    user: { id: 'u3', name: 'Maria Rodriguez', avatar: 'MR' },
    lastMessage: 'Can we schedule a meeting tomorrow?',
    timestamp: '3h ago',
    unreadCount: 1,
  },
  {
    id: 'c4',
    user: { id: 'u4', name: 'John Doe', avatar: 'JD' },
    lastMessage: 'Thanks for the help!',
    timestamp: '1d ago',
    unreadCount: 0,
  },
];

const MessagesScreen: React.FC<MessagesScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const [searchText, setSearchText] = useState('');

  const handleConversationPress = (conversationId: string, userId: string, userName: string) => {
    navigation.navigate('Chat', { conversationId, userId, userName });
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      {/* Header */}
      <View className="px-6 py-4 border-b border-slate-800">
        <View className="flex-row items-center justify-between mb-4">
          <Text
            className={`text-3xl font-black ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Messages
          </Text>
          <TouchableOpacity className="w-10 h-10 bg-blue-600 rounded-full items-center justify-center">
            <Edit size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View
          className={`flex-row items-center px-4 h-12 rounded-2xl border ${
            isDarkMode
              ? 'bg-slate-900 border-slate-800'
              : 'bg-slate-50 border-slate-100'
          }`}
        >
          <Search size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          <TextInput
            placeholder="Search messages..."
            placeholderTextColor={isDarkMode ? '#475569' : '#94a3b8'}
            value={searchText}
            onChangeText={setSearchText}
            className={`flex-1 ml-2 font-medium ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          />
        </View>
      </View>

      {/* Conversations List */}
      {mockConversations.length > 0 ? (
        <ScrollView showsVerticalScrollIndicator={false}>
          {mockConversations.map((conversation, index) => (
            <Animated.View
              key={conversation.id}
              entering={FadeInDown.delay(index * 50)}
            >
              <TouchableOpacity
                onPress={() =>
                  handleConversationPress(
                    conversation.id,
                    conversation.user.id,
                    conversation.user.name
                  )
                }
                className={`px-6 py-4 flex-row items-center border-b ${
                  isDarkMode ? 'border-slate-800' : 'border-slate-100'
                }`}
              >
                {/* Avatar */}
                <View className="relative mr-4">
                  <View className="w-14 h-14 bg-blue-600 rounded-full items-center justify-center">
                    <Text className="text-white font-bold text-lg">
                      {conversation.user.avatar}
                    </Text>
                  </View>
                  {conversation.unreadCount > 0 && (
                    <View className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full items-center justify-center border-2 border-slate-950">
                      <Text className="text-white font-bold text-xs">
                        {conversation.unreadCount}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Content */}
                <View className="flex-1">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text
                      className={`text-base font-bold ${
                        conversation.unreadCount > 0
                          ? isDarkMode
                            ? 'text-white'
                            : 'text-slate-900'
                          : isDarkMode
                          ? 'text-slate-300'
                          : 'text-slate-700'
                      }`}
                    >
                      {conversation.user.name}
                    </Text>
                    <Text
                      className={`text-xs ${
                        conversation.unreadCount > 0
                          ? 'text-blue-600'
                          : isDarkMode
                          ? 'text-slate-500'
                          : 'text-slate-400'
                      }`}
                    >
                      {conversation.timestamp}
                    </Text>
                  </View>
                  <Text
                    className={`text-sm ${
                      conversation.unreadCount > 0
                        ? isDarkMode
                          ? 'text-slate-300'
                          : 'text-slate-700'
                        : isDarkMode
                        ? 'text-slate-500'
                        : 'text-slate-400'
                    }`}
                    numberOfLines={1}
                  >
                    {conversation.lastMessage}
                  </Text>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </ScrollView>
      ) : (
        <View className="flex-1 items-center justify-center px-8">
          <Animated.View entering={FadeInDown} className="items-center">
            <View
              className="w-24 h-24 rounded-full items-center justify-center mb-6"
              style={{ backgroundColor: '#3b82f620' }}
            >
              <MessageCircle size={48} color="#3b82f6" />
            </View>
            <Text
              className={`text-2xl font-bold text-center mb-3 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              No Messages Yet
            </Text>
            <Text
              className={`text-base text-center ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Start a conversation with your teammates
            </Text>
          </Animated.View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default MessagesScreen;
