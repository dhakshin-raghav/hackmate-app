import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Users,
  Calendar,
  GitBranch,
  ExternalLink,
  UserPlus,
  UserMinus,
  Edit,
  Trash2,
  ChevronRight,
  Crown,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from '../../components/common/Button';

interface TeamDetailScreenProps {
  route: { params: { teamId: string } };
  navigation: any;
}

// Mock data
const mockTeam = {
  id: 't1',
  name: 'AI Innovators',
  hackathon: {
    id: 'h1',
    title: 'Google AI Challenge',
  },
  description:
    'Building an accessibility tool using computer vision to help visually impaired individuals navigate indoor spaces.',
  techStack: ['Python', 'TensorFlow', 'React Native', 'Firebase'],
  maxMembers: 4,
  status: 'Competing', // Forming | Ready | Competing | Completed
  projectLink: 'https://github.com/team/project',
  members: [
    {
      id: 'm1',
      name: 'Sarah Chen',
      avatar: 'SC',
      role: 'Owner',
      skills: ['Python', 'ML'],
      joinedDate: '2026-02-01',
    },
    {
      id: 'm2',
      name: 'Alex Kumar',
      avatar: 'AK',
      role: 'Member',
      skills: ['React Native', 'UI/UX'],
      joinedDate: '2026-02-05',
    },
    {
      id: 'm3',
      name: 'Maria Rodriguez',
      avatar: 'MR',
      role: 'Member',
      skills: ['Backend', 'DevOps'],
      joinedDate: '2026-02-07',
    },
  ],
  currentUserId: 'm1', // Simulating logged in user
};

const TeamDetailScreen: React.FC<TeamDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { teamId } = route.params;
  const { isDarkMode } = useThemeStore();
  const [team, setTeam] = useState(mockTeam);

  const isOwner = team.members.find((m) => m.id === team.currentUserId)?.role === 'Owner';

  const handleInviteMember = () => {
    Alert.alert('Invite Member', 'Search for college students to invite');
  };

  const handleRemoveMember = (memberId: string, memberName: string) => {
    Alert.alert(
      'Remove Member',
      `Remove ${memberName} from the team?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Removed', `${memberName} has been removed from the team`);
          },
        },
      ]
    );
  };

  const handleLeaveTeam = () => {
    Alert.alert(
      'Leave Team',
      'Are you sure you want to leave this team?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Left', 'You have left the team');
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleDisbandTeam = () => {
    Alert.alert(
      'Disband Team',
      'This will permanently delete the team and remove all members. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Disband',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Disbanded', 'Team has been disbanded');
            navigation.goBack();
          },
        },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Forming':
        return { bg: '#3b82f6', text: 'text-blue-600' };
      case 'Ready':
        return { bg: '#10b981', text: 'text-green-600' };
      case 'Competing':
        return { bg: '#f59e0b', text: 'text-orange-600' };
      case 'Completed':
        return { bg: '#6366f1', text: 'text-indigo-600' };
      default:
        return { bg: '#64748b', text: 'text-slate-600' };
    }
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
        {isOwner && (
          <View className="flex-row gap-3">
            <TouchableOpacity>
              <Edit size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDisbandTeam}>
              <Trash2 size={24} color="#ef4444" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Team Header */}
        <Animated.View entering={FadeInDown} className="px-6 py-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text
              className={`text-3xl font-black flex-1 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {team.name}
            </Text>
            <View
              className="px-3 py-1.5 rounded-full"
              style={{ backgroundColor: getStatusColor(team.status).bg + '20' }}
            >
              <Text className={`font-bold text-sm ${getStatusColor(team.status).text}`}>
                {team.status}
              </Text>
            </View>
          </View>

          {/* Hackathon Card */}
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
              {team.hackathon.title}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Team Stats */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 mb-6">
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
                {team.members.length}/{team.maxMembers}
              </Text>
              <Text
                className={`text-xs ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Members
              </Text>
            </View>
            <View
              className={`flex-1 p-4 rounded-2xl ${
                isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              <GitBranch size={20} color="#8b5cf6" />
              <Text
                className={`text-2xl font-bold mt-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {team.techStack.length}
              </Text>
              <Text
                className={`text-xs ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                Technologies
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Description */}
        <Animated.View entering={FadeInDown.delay(150)} className="px-6 mb-6">
          <Text
            className={`text-lg font-bold mb-3 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            About
          </Text>
          <Text
            className={`text-base leading-6 ${
              isDarkMode ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {team.description}
          </Text>
        </Animated.View>

        {/* Tech Stack */}
        <Animated.View entering={FadeInDown.delay(200)} className="px-6 mb-6">
          <Text
            className={`text-lg font-bold mb-3 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Tech Stack
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {team.techStack.map((tech, index) => (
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
                  {tech}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Project Link */}
        {team.projectLink && (
          <Animated.View entering={FadeInDown.delay(250)} className="px-6 mb-6">
            <Text
              className={`text-lg font-bold mb-3 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Project Link
            </Text>
            <TouchableOpacity
              className={`flex-row items-center p-4 rounded-2xl ${
                isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              <ExternalLink
                size={20}
                color={isDarkMode ? '#3b82f6' : '#2563eb'}
              />
              <Text className="text-blue-600 font-bold ml-2 flex-1">
                {team.projectLink}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Members List */}
        <Animated.View entering={FadeInDown.delay(300)} className="px-6 mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text
              className={`text-lg font-bold ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Members ({team.members.length})
            </Text>
            {isOwner && team.members.length < team.maxMembers && (
              <TouchableOpacity onPress={handleInviteMember}>
                <UserPlus size={20} color="#3b82f6" />
              </TouchableOpacity>
            )}
          </View>

          {team.members.map((member, index) => (
            <Animated.View
              key={member.id}
              entering={FadeInDown.delay(350 + index * 50)}
            >
              <TouchableOpacity
                onPress={() => navigation.navigate('Profile', { userId: member.id })}
                className={`flex-row items-center p-4 rounded-2xl mb-2 ${
                  isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
                }`}
              >
                <View className="w-12 h-12 bg-blue-600 rounded-full items-center justify-center mr-3">
                  <Text className="text-white font-bold">{member.avatar}</Text>
                </View>
                <View className="flex-1">
                  <View className="flex-row items-center">
                    <Text
                      className={`font-bold ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {member.name}
                    </Text>
                    {member.role === 'Owner' && (
                      <View className="ml-2">
                        <Crown size={14} color="#f59e0b" />
                      </View>
                    )}
                  </View>
                  <Text
                    className={`text-xs ${
                      isDarkMode ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    Joined {new Date(member.joinedDate).toLocaleDateString()}
                  </Text>
                  <View className="flex-row flex-wrap gap-1 mt-1">
                    {member.skills.map((skill, idx) => (
                      <Text
                        key={idx}
                        className={`text-xs ${
                          isDarkMode ? 'text-blue-400' : 'text-blue-600'
                        }`}
                      >
                        {skill}
                        {idx < member.skills.length - 1 ? ' • ' : ''}
                      </Text>
                    ))}
                  </View>
                </View>
                {isOwner && member.role !== 'Owner' && (
                  <TouchableOpacity
                    onPress={() => handleRemoveMember(member.id, member.name)}
                  >
                    <UserMinus size={20} color="#ef4444" />
                  </TouchableOpacity>
                )}
                {!isOwner && (
                  <ChevronRight
                    size={20}
                    color={isDarkMode ? '#94a3b8' : '#64748b'}
                  />
                )}
              </TouchableOpacity>
            </Animated.View>
          ))}
        </Animated.View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View
        className={`absolute bottom-0 left-0 right-0 px-6 py-4 border-t ${
          isDarkMode
            ? 'bg-slate-950 border-slate-800'
            : 'bg-white border-slate-100'
        }`}
      >
        {!isOwner ? (
          <Button
            title="Leave Team"
            onPress={handleLeaveTeam}
            variant="outline"
            size="lg"
          />
        ) : (
          <Button
            title="Invite Members"
            onPress={handleInviteMember}
            variant="primary"
            size="lg"
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default TeamDetailScreen;
