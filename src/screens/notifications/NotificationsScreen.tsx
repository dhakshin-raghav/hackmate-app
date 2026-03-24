import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Bell,
  Heart,
  Users,
  MessageCircle,
  ThumbsUp,
  UserPlus,
  Calendar,
  Trophy,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';

interface NotificationsScreenProps {
  navigation: any;
}

const mockNotifications = [
  {
    id: 'n1',
    type: 'interest',
    icon: Heart,
    iconColor: '#ef4444',
    title: 'New Interest in Request',
    description: 'Alex Kumar expressed interest in your teammate request',
    time: '5m ago',
    isRead: false,
    actionRoute: 'TeammateRequestDetail',
    actionParams: { requestId: 'r1' },
  },
  {
    id: 'n2',
    type: 'team',
    icon: Users,
    iconColor: '#8b5cf6',
    title: 'Team Invitation',
    description: 'Sarah Chen invited you to join "AI Innovators"',
    time: '1h ago',
    isRead: false,
    actionRoute: 'TeamDetail',
    actionParams: { teamId: 't1' },
  },
  {
    id: 'n3',
    type: 'message',
    icon: MessageCircle,
    iconColor: '#3b82f6',
    title: 'New Message',
    description: 'Maria Rodriguez sent you a message',
    time: '2h ago',
    isRead: false,
    actionRoute: 'Chat',
    actionParams: { conversationId: 'c3', userId: 'u3', userName: 'Maria Rodriguez' },
  },
  {
    id: 'n4',
    type: 'deadline',
    icon: Calendar,
    iconColor: '#f59e0b',
    title: 'Hackathon Deadline Reminder',
    description: 'Google AI Challenge registration closes in 2 days',
    time: '3h ago',
    isRead: true,
    actionRoute: 'HackathonDetail',
    actionParams: { hackathonId: 'h1' },
  },
  {
    id: 'n5',
    type: 'upvote',
    icon: ThumbsUp,
    iconColor: '#10b981',
    title: 'Resource Upvoted',
    description: '5 people upvoted your "React Native Starter Template"',
    time: '1d ago',
    isRead: true,
    actionRoute: 'ResourceDetail',
    actionParams: { resourceId: 'r1' },
  },
  {
    id: 'n6',
    type: 'team_accept',
    icon: UserPlus,
    iconColor: '#14b8a6',
    title: 'Team Invite Accepted',
    description: 'John Doe accepted your team invitation',
    time: '1d ago',
    isRead: true,
    actionRoute: 'TeamDetail',
    actionParams: { teamId: 't1' },
  },
];

const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();

  const unreadNotifications = mockNotifications.filter((n) => !n.isRead);
  const readNotifications = mockNotifications.filter((n) => n.isRead);

  const handleNotificationPress = (notification: typeof mockNotifications[0]) => {
    // Mark as read logic here
    if (notification.actionRoute && notification.actionParams) {
      navigation.navigate(notification.actionRoute, notification.actionParams);
    }
  };

  const handleMarkAllRead = () => {
    // Mark all as read logic
  };

  const renderNotification = (notification: typeof mockNotifications[0], index: number) => {
    const Icon = notification.icon;
    return (
      <Animated.View
        key={notification.id}
        entering={FadeInDown.delay(index * 50)}
      >
        <TouchableOpacity
          onPress={() => handleNotificationPress(notification)}
          className={`px-6 py-4 flex-row items-start border-b ${
            !notification.isRead
              ? isDarkMode
                ? 'bg-slate-900/50'
                : 'bg-blue-50/50'
              : ''
          } ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}
        >
          {/* Icon */}
          <View
            className="w-12 h-12 rounded-full items-center justify-center mr-4"
            style={{ backgroundColor: notification.iconColor + '20' }}
          >
            <Icon size={24} color={notification.iconColor} />
          </View>

          {/* Content */}
          <View className="flex-1">
            <View className="flex-row items-start justify-between mb-1">
              <Text
                className={`text-base font-bold flex-1 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {notification.title}
              </Text>
              {!notification.isRead && (
                <View className="w-2.5 h-2.5 bg-blue-600 rounded-full ml-2 mt-1" />
              )}
            </View>
            <Text
              className={`text-sm mb-1 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {notification.description}
            </Text>
            <Text
              className={`text-xs ${
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              {notification.time}
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      {/* Header */}
      <View className="px-6 py-4 border-b border-slate-800">
        <View className="flex-row items-center justify-between">
          <Text
            className={`text-3xl font-black ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Notifications
          </Text>
          {unreadNotifications.length > 0 && (
            <TouchableOpacity onPress={handleMarkAllRead}>
              <Text className="text-blue-600 font-bold text-sm">
                Mark all read
              </Text>
            </TouchableOpacity>
          )}
        </View>
        {unreadNotifications.length > 0 && (
          <Text
            className={`text-sm mt-2 ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {unreadNotifications.length} unread notification
            {unreadNotifications.length !== 1 ? 's' : ''}
          </Text>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Unread Section */}
        {unreadNotifications.length > 0 && (
          <View>
            <View className="px-6 py-3">
              <Text
                className={`text-xs font-bold uppercase tracking-wider ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                New
              </Text>
            </View>
            {unreadNotifications.map((notification, index) =>
              renderNotification(notification, index)
            )}
          </View>
        )}

        {/* Read Section */}
        {readNotifications.length > 0 && (
          <View>
            <View className="px-6 py-3">
              <Text
                className={`text-xs font-bold uppercase tracking-wider ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Earlier
              </Text>
            </View>
            {readNotifications.map((notification, index) =>
              renderNotification(notification, unreadNotifications.length + index)
            )}
          </View>
        )}

        {/* Empty State */}
        {mockNotifications.length === 0 && (
          <View className="flex-1 items-center justify-center px-8 py-24">
            <Animated.View entering={FadeInDown} className="items-center">
              <View
                className="w-24 h-24 rounded-full items-center justify-center mb-6"
                style={{ backgroundColor: '#3b82f620' }}
              >
                <Bell size={48} color="#3b82f6" />
              </View>
              <Text
                className={`text-2xl font-bold text-center mb-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                No Notifications
              </Text>
              <Text
                className={`text-base text-center ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                You're all caught up!
              </Text>
            </Animated.View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsScreen;
