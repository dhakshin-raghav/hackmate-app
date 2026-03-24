import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Send, Smile, Paperclip } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';

interface ChatScreenProps {
  route: { params: { conversationId: string; userId: string; userName: string } };
  navigation: any;
}

const mockMessages = [
  {
    id: 'm1',
    senderId: 'u1',
    text: 'Hey! I saw your teammate request for the Google AI Challenge',
    timestamp: '10:30 AM',
    isOwn: false,
  },
  {
    id: 'm2',
    senderId: 'current',
    text: 'Hi! Yes, we\'re looking for someone with ML experience',
    timestamp: '10:32 AM',
    isOwn: true,
  },
  {
    id: 'm3',
    senderId: 'u1',
    text: 'Perfect! I\'ve been working with TensorFlow for about 2 years now',
    timestamp: '10:33 AM',
    isOwn: false,
  },
  {
    id: 'm4',
    senderId: 'u1',
    text: 'Would love to discuss the project in detail',
    timestamp: '10:33 AM',
    isOwn: false,
  },
  {
    id: 'm5',
    senderId: 'current',
    text: 'That\'s great! We\'re building an accessibility tool using computer vision',
    timestamp: '10:35 AM',
    isOwn: true,
  },
  {
    id: 'm6',
    senderId: 'current',
    text: 'Can we schedule a call tomorrow?',
    timestamp: '10:35 AM',
    isOwn: true,
  },
];

const ChatScreen: React.FC<ChatScreenProps> = ({ route, navigation }) => {
  const { userId, userName } = route.params;
  const { isDarkMode } = useThemeStore();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Scroll to bottom on mount
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: false });
    }, 100);
  }, []);

  const handleSend = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: `m${messages.length + 1}`,
      senderId: 'current',
      text: message.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
      isOwn: true,
    };

    setMessages([...messages, newMessage]);
    setMessage('');

    // Scroll to bottom after sending
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center border-b border-slate-800">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold text-base">← Back</Text>
        </TouchableOpacity>
        <View className="flex-1 items-center">
          <Text
            className={`text-lg font-bold ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {userName}
          </Text>
          <Text
            className={`text-xs ${
              isDarkMode ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            Active now
          </Text>
        </View>
        <View style={{ width: 60 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={0}
      >
        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 24 }}
        >
          {messages.map((msg, index) => (
            <Animated.View
              key={msg.id}
              entering={msg.isOwn ? FadeInUp.delay(index * 50) : FadeInDown.delay(index * 50)}
              className={`mb-3 ${msg.isOwn ? 'items-end' : 'items-start'}`}
            >
              {/* Message Bubble */}
              <View
                className={`max-w-[75%] px-4 py-3 rounded-3xl ${
                  msg.isOwn
                    ? 'bg-blue-600 rounded-br-md'
                    : isDarkMode
                    ? 'bg-slate-900 rounded-bl-md'
                    : 'bg-slate-100 rounded-bl-md'
                }`}
              >
                <Text
                  className={`text-base ${
                    msg.isOwn
                      ? 'text-white'
                      : isDarkMode
                      ? 'text-white'
                      : 'text-slate-900'
                  }`}
                >
                  {msg.text}
                </Text>
              </View>

              {/* Timestamp */}
              <Text
                className={`text-xs mt-1 px-2 ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {msg.timestamp}
              </Text>
            </Animated.View>
          ))}
        </ScrollView>

        {/* Input Bar */}
        <View
          className={`px-4 py-3 border-t ${
            isDarkMode
              ? 'bg-slate-950 border-slate-800'
              : 'bg-white border-slate-100'
          }`}
        >
          <View className="flex-row items-center">
            {/* Emoji Button */}
            <TouchableOpacity className="mr-3">
              <Smile size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            </TouchableOpacity>

            {/* Input */}
            <View
              className={`flex-1 flex-row items-center px-4 py-3 rounded-full ${
                isDarkMode ? 'bg-slate-900' : 'bg-slate-100'
              }`}
            >
              <TextInput
                placeholder="Type a message..."
                placeholderTextColor={isDarkMode ? '#475569' : '#94a3b8'}
                value={message}
                onChangeText={setMessage}
                multiline
                className={`flex-1 font-medium ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              />
              <TouchableOpacity className="ml-2">
                <Paperclip size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>
            </View>

            {/* Send Button */}
            <TouchableOpacity
              onPress={handleSend}
              disabled={!message.trim()}
              className={`ml-3 w-11 h-11 rounded-full items-center justify-center ${
                message.trim() ? 'bg-blue-600' : isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
              }`}
            >
              <Send
                size={20}
                color={message.trim() ? 'white' : isDarkMode ? '#475569' : '#94a3b8'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;
