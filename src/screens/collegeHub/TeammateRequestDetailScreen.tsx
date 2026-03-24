import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  User,
  Calendar,
  Users,
  MessageCircle,
  Share2,
  Edit,
  Trash2,
  ChevronRight,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from '../../components/common/Button';

interface TeammateRequestDetailScreenProps {
  route: { params: { requestId: string } };
  navigation: any;
}

// Mock data
const mockRequest = {
  id: '1',
  user: {
    id: 'u1',
    name: 'Sarah Chen',
    avatar: 'SC',
    major: 'Computer Science',
    graduationYear: 2026,
    college: 'MIT',
  },
  title: 'Need AI Engineer for Google Challenge',
  description:
    'Building a vision-based accessibility tool that helps visually impaired people navigate spaces. We have the frontend and basic ML model done, but need someone skilled in computer vision and model optimization.',
  hackathon: {
    id: 'h1',
    title: 'Google AI Sprint',
  },
  requiredSkills: ['Python', 'TensorFlow', 'Computer Vision'],
  preferredSkills: ['PyTorch', 'OpenCV'],
  teamSize: 4,
  currentTeamSize: 2,
  experienceLevel: 'Advanced',
  deadline: '2026-03-01',
  postedTime: '2 hours ago',
  interestedUsers: [
    { id: 'i1', name: 'Alex Kumar', avatar: 'AK', major: 'AI/ML' },
    { id: 'i2', name: 'Maria Rodriguez', avatar: 'MR', major: 'Data Science' },
  ],
  isOwnPost: false,
};

const TeammateRequestDetailScreen: React.FC<TeammateRequestDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { requestId } = route.params;
  const { isDarkMode } = useThemeStore();
  const [hasExpressedInterest, setHasExpressedInterest] = useState(false);

  const request = mockRequest; // In real app, fetch by requestId

  const handleExpressInterest = () => {
    Alert.alert(
      'Express Interest',
      'Send a message with your interest?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send',
          onPress: () => {
            setHasExpressedInterest(true);
            Alert.alert('Success', 'Your interest has been sent!');
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this teammate request: ${request.title}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = () => {
    // Navigate to edit screen
    Alert.alert('Edit', 'Edit functionality coming soon');
  };

  const handleDelete = () => {
    Alert.alert('Delete Request', 'Are you sure you want to delete this request?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          Alert.alert('Deleted', 'Request has been deleted');
          navigation.goBack();
        },
      },
    ]);
  };

  const handleUserProfile = (userId: string) => {
    navigation.navigate('Profile', { userId });
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-slate-800">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold text-base">← Back</Text>
        </TouchableOpacity>
        <View className="flex-row gap-3">
          <TouchableOpacity onPress={handleShare}>
            <Share2 size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          </TouchableOpacity>
          {request.isOwnPost && (
            <>
              <TouchableOpacity onPress={handleEdit}>
                <Edit size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>
              <TouchableOpacity onPress={handleDelete}>
                <Trash2 size={24} color="#ef4444" />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Poster Info */}
        <Animated.View entering={FadeInDown} className="px-6 py-6">
          <TouchableOpacity
            onPress={() => handleUserProfile(request.user.id)}
            className={`flex-row items-center p-4 rounded-2xl ${
              isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
            }`}
          >
            <View className="w-14 h-14 bg-blue-600 rounded-full items-center justify-center mr-4">
              <Text className="text-white font-bold text-xl">
                {request.user.avatar}
              </Text>
            </View>
            <View className="flex-1">
              <Text
                className={`text-lg font-bold ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {request.user.name}
              </Text>
              <Text
                className={`text-sm ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {request.user.major} • Class of {request.user.graduationYear}
              </Text>
            </View>
            <ChevronRight size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          </TouchableOpacity>
        </Animated.View>

        {/* Title */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 mb-4">
          <Text
            className={`text-3xl font-black ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {request.title}
          </Text>
          <Text
            className={`text-sm mt-2 ${
              isDarkMode ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            Posted {request.postedTime}
          </Text>
        </Animated.View>

        {/* Hackathon Card */}
        <Animated.View entering={FadeInDown.delay(150)} className="px-6 mb-6">
          <TouchableOpacity
            className={`p-4 rounded-2xl border ${
              isDarkMode
                ? 'bg-blue-600/10 border-blue-600/30'
                : 'bg-blue-50 border-blue-100'
            }`}
          >
            <Text
              className={`text-xs font-bold mb-1 ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`}
            >
              HACKATHON
            </Text>
            <Text
              className={`text-lg font-bold ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {request.hackathon.title}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Description */}
        <Animated.View entering={FadeInDown.delay(200)} className="px-6 mb-6">
          <Text
            className={`text-base leading-6 ${
              isDarkMode ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {request.description}
          </Text>
        </Animated.View>

        {/* Required Skills */}
        <Animated.View entering={FadeInDown.delay(250)} className="px-6 mb-6">
          <Text
            className={`text-lg font-bold mb-3 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Required Skills
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {request.requiredSkills.map((skill, index) => (
              <View
                key={index}
                className="bg-blue-600 px-4 py-2 rounded-full"
              >
                <Text className="text-white font-bold text-sm">{skill}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Preferred Skills */}
        {request.preferredSkills.length > 0 && (
          <Animated.View entering={FadeInDown.delay(300)} className="px-6 mb-6">
            <Text
              className={`text-lg font-bold mb-3 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Preferred Skills
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {request.preferredSkills.map((skill, index) => (
                <View
                  key={index}
                  className={`px-4 py-2 rounded-full ${
                    isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
                  }`}
                >
                  <Text
                    className={`font-bold text-sm ${
                      isDarkMode ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {skill}
                  </Text>
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        {/* Team Details */}
        <Animated.View entering={FadeInDown.delay(350)} className="px-6 mb-6">
          <Text
            className={`text-lg font-bold mb-3 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Team Details
          </Text>
          <View className="flex-row gap-3">
            <View
              className={`flex-1 p-4 rounded-2xl ${
                isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              <Users size={20} color="#3b82f6" />
              <Text
                className={`text-2xl font-bold mt-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {request.currentTeamSize}/{request.teamSize}
              </Text>
              <Text
                className={`text-xs ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Team Size
              </Text>
            </View>
            <View
              className={`flex-1 p-4 rounded-2xl ${
                isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              <Calendar size={20} color="#8b5cf6" />
              <Text
                className={`text-lg font-bold mt-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {request.experienceLevel}
              </Text>
              <Text
                className={`text-xs ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Experience
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Interested Users (Only visible to poster) */}
        {request.isOwnPost && request.interestedUsers.length > 0 && (
          <Animated.View entering={FadeInDown.delay(400)} className="px-6 mb-6">
            <Text
              className={`text-lg font-bold mb-3 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Interested Users ({request.interestedUsers.length})
            </Text>
            {request.interestedUsers.map((user) => (
              <TouchableOpacity
                key={user.id}
                onPress={() => handleUserProfile(user.id)}
                className={`flex-row items-center p-4 rounded-2xl mb-2 ${
                  isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
                }`}
              >
                <View className="w-12 h-12 bg-purple-600 rounded-full items-center justify-center mr-3">
                  <Text className="text-white font-bold">{user.avatar}</Text>
                </View>
                <View className="flex-1">
                  <Text
                    className={`font-bold ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {user.name}
                  </Text>
                  <Text
                    className={`text-sm ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {user.major}
                  </Text>
                </View>
                <ChevronRight
                  size={20}
                  color={isDarkMode ? '#94a3b8' : '#64748b'}
                />
              </TouchableOpacity>
            ))}
          </Animated.View>
        )}
      </ScrollView>

      {/* Bottom Action Bar */}
      {!request.isOwnPost && (
        <View
          className={`absolute bottom-0 left-0 right-0 px-6 py-4 border-t ${
            isDarkMode
              ? 'bg-slate-950 border-slate-800'
              : 'bg-white border-slate-100'
          }`}
        >
          <Button
            title={hasExpressedInterest ? 'Interest Sent ✓' : 'Express Interest'}
            onPress={handleExpressInterest}
            variant={hasExpressedInterest ? 'secondary' : 'primary'}
            size="lg"
            disabled={hasExpressedInterest}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default TeammateRequestDetailScreen;
