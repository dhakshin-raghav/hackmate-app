import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Share2,
  MapPin,
  GraduationCap,
  Github,
  Linkedin,
  Trophy,
  Users,
  Award,
  Code,
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from '../../components/common/Button';

interface ProfileScreenProps {
  route: {
    params: {
      userId: string;
    };
  };
  navigation: any;
}

// Mock user data
const mockUser = {
  id: '2',
  name: 'Alex Thompson',
  email: 'alex.thompson@stanford.edu',
  college: 'Stanford University',
  major: 'Computer Science',
  graduationYear: 2025,
  bio: 'Full-stack developer passionate about AI/ML and building innovative solutions. Currently exploring Web3 and blockchain technologies.',
  avatar: 'AT',
  location: 'San Francisco, CA',
  skills: [
    'React',
    'TypeScript',
    'Python',
    'Machine Learning',
    'Node.js',
    'AWS',
    'Docker',
    'GraphQL',
  ],
  githubUrl: 'https://github.com/alexthompson',
  linkedinUrl: 'https://linkedin.com/in/alexthompson',
  stats: {
    hackathonsParticipated: 23,
    projects: 15,
    teamsJoined: 8,
    wins: 5,
  },
  achievements: [
    {
      id: '1',
      title: 'MLH Top 50',
      description: 'Ranked in top 50 MLH hackers',
      icon: '🏆',
      date: '2026',
    },
    {
      id: '2',
      title: 'First Place - HackMIT',
      description: 'Won first place at HackMIT 2025',
      icon: '🥇',
      date: '2025',
    },
    {
      id: '3',
      title: 'Best AI Project',
      description: 'Best AI/ML project at TechCrunch Disrupt',
      icon: '🤖',
      date: '2025',
    },
  ],
  recentProjects: [
    {
      id: '1',
      name: 'AI Study Buddy',
      description: 'AI-powered study companion for students',
      tech: ['Python', 'TensorFlow', 'React'],
      award: 'Best Education Hack',
    },
    {
      id: '2',
      name: 'Climate Tracker',
      description: 'Real-time climate data visualization',
      tech: ['React', 'D3.js', 'Node.js'],
      award: '2nd Place',
    },
  ],
};

const ProfileScreen: React.FC<ProfileScreenProps> = ({ route, navigation }) => {
  const { userId: _userId } = route.params;
  const { isDarkMode } = useThemeStore();
  const [activeTab, setActiveTab] = useState<'about' | 'projects' | 'achievements'>('about');

  const user = mockUser; // In real app, fetch by userId

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${user.name}'s profile!`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleMessage = () => {
    // Navigate to chat screen
    navigation.navigate('Chat', {
      userId: user.id,
      userName: user.name,
      conversationId: `conv_${user.id}`,
    });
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

        <Text
          className={`text-lg font-black ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          Profile
        </Text>

        <TouchableOpacity
          onPress={handleShare}
          className={`w-10 h-10 rounded-full items-center justify-center ${
            isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
          }`}
        >
          <Share2 size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Profile Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 py-8">
          {/* Avatar */}
          <View className="items-center mb-6">
            <View className="w-24 h-24 bg-blue-600 rounded-[32px] items-center justify-center shadow-xl shadow-blue-600/30">
              <Text className="text-white font-black text-4xl">
                {user.avatar}
              </Text>
            </View>
          </View>

          {/* Name & Info */}
          <Text
            className={`text-3xl font-black text-center mb-2 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {user.name}
          </Text>

          <View className="items-center mb-4">
            <View className="flex-row items-center mb-2">
              <GraduationCap size={16} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              <Text
                className={`ml-2 font-bold ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {user.major} • Class of {user.graduationYear}
              </Text>
            </View>
            <View className="flex-row items-center">
              <MapPin size={16} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              <Text
                className={`ml-2 font-medium ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {user.location}
              </Text>
            </View>
          </View>

          {/* Bio */}
          {user.bio && (
            <Text
              className={`text-center leading-6 mb-6 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {user.bio}
            </Text>
          )}

          {/* Action Buttons */}
          <View className="flex-row gap-3 mb-6">
            <Button
              title="Message"
              onPress={handleMessage}
              className="flex-1"
            />
            <TouchableOpacity
              className={`px-6 py-3.5 rounded-2xl border ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-slate-50 border-slate-100'
              }`}
            >
              <Github size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            </TouchableOpacity>
            <TouchableOpacity
              className={`px-6 py-3.5 rounded-2xl border ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-slate-50 border-slate-100'
              }`}
            >
              <Linkedin size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            </TouchableOpacity>
          </View>

          {/* Stats Grid */}
          <View
            className={`flex-row flex-wrap rounded-[32px] border overflow-hidden ${
              isDarkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-slate-50 border-slate-100'
            }`}
          >
            <StatBox
              icon={Trophy}
              value={user.stats.hackathonsParticipated}
              label="Hackathons"
              isDarkMode={isDarkMode}
            />
            <StatBox
              icon={Code}
              value={user.stats.projects}
              label="Projects"
              isDarkMode={isDarkMode}
            />
            <StatBox
              icon={Users}
              value={user.stats.teamsJoined}
              label="Teams"
              isDarkMode={isDarkMode}
            />
            <StatBox
              icon={Award}
              value={user.stats.wins}
              label="Wins"
              isDarkMode={isDarkMode}
            />
          </View>
        </Animated.View>

        {/* Tab Navigation */}
        <View className="px-6 mb-6">
          <View
            className={`flex-row p-1 rounded-2xl ${
              isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
            }`}
          >
            <TabButton
              label="About"
              active={activeTab === 'about'}
              onPress={() => setActiveTab('about')}
              isDarkMode={isDarkMode}
            />
            <TabButton
              label="Projects"
              active={activeTab === 'projects'}
              onPress={() => setActiveTab('projects')}
              isDarkMode={isDarkMode}
            />
            <TabButton
              label="Achievements"
              active={activeTab === 'achievements'}
              onPress={() => setActiveTab('achievements')}
              isDarkMode={isDarkMode}
            />
          </View>
        </View>

        {/* Tab Content */}
        <View className="px-6">
          {activeTab === 'about' && (
            <Animated.View entering={FadeInDown}>
              {/* Skills */}
              <SectionTitle title="Skills" isDarkMode={isDarkMode} />
              <View className="flex-row flex-wrap gap-2 mb-6">
                {user.skills.map((skill) => (
                  <View
                    key={skill}
                    className={`px-4 py-2.5 rounded-full border ${
                      isDarkMode
                        ? 'bg-slate-900 border-slate-800'
                        : 'bg-white border-slate-100'
                    }`}
                  >
                    <Text
                      className={`font-bold text-sm ${
                        isDarkMode ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {skill}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Education */}
              <SectionTitle title="Education" isDarkMode={isDarkMode} />
              <View
                className={`p-5 rounded-2xl border mb-6 ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800'
                    : 'bg-white border-slate-100'
                }`}
              >
                <Text
                  className={`text-lg font-bold mb-1 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {user.college}
                </Text>
                <Text
                  className={`font-medium ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {user.major} • {user.graduationYear}
                </Text>
              </View>
            </Animated.View>
          )}

          {activeTab === 'projects' && (
            <Animated.View entering={FadeInDown}>
              {user.recentProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isDarkMode={isDarkMode}
                  delay={index * 100}
                />
              ))}
            </Animated.View>
          )}

          {activeTab === 'achievements' && (
            <Animated.View entering={FadeInDown}>
              {user.achievements.map((achievement, index) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                  isDarkMode={isDarkMode}
                  delay={index * 100}
                />
              ))}
            </Animated.View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Sub-components
interface StatBoxProps {
  icon: any;
  value: number;
  label: string;
  isDarkMode: boolean;
}

const StatBox: React.FC<StatBoxProps> = ({ icon: Icon, value, label, isDarkMode }) => (
  <View className="w-1/2 p-4 items-center">
    <Icon size={24} color="#3b82f6" />
    <Text
      className={`text-2xl font-black mt-2 ${
        isDarkMode ? 'text-white' : 'text-slate-900'
      }`}
    >
      {value}
    </Text>
    <Text
      className={`text-sm font-medium ${
        isDarkMode ? 'text-slate-400' : 'text-slate-500'
      }`}
    >
      {label}
    </Text>
  </View>
);

interface TabButtonProps {
  label: string;
  active: boolean;
  onPress: () => void;
  isDarkMode: boolean;
}

const TabButton: React.FC<TabButtonProps> = ({
  label,
  active,
  onPress,
  isDarkMode,
}) => (
  <TouchableOpacity
    onPress={onPress}
    className={`flex-1 py-3 rounded-xl ${
      active
        ? 'bg-blue-600'
        : isDarkMode
        ? 'bg-slate-900'
        : 'bg-slate-50'
    }`}
  >
    <Text
      className={`text-center font-bold ${
        active ? 'text-white' : isDarkMode ? 'text-slate-400' : 'text-slate-500'
      }`}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

const SectionTitle: React.FC<{ title: string; isDarkMode: boolean }> = ({
  title,
  isDarkMode,
}) => (
  <Text
    className={`text-sm font-bold uppercase tracking-wider mb-4 ${
      isDarkMode ? 'text-slate-500' : 'text-slate-400'
    }`}
  >
    {title}
  </Text>
);

interface ProjectCardProps {
  project: any;
  isDarkMode: boolean;
  delay: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, isDarkMode, delay }) => (
  <Animated.View
    entering={FadeInDown.delay(delay)}
    className={`p-5 rounded-2xl border mb-4 ${
      isDarkMode
        ? 'bg-slate-900 border-slate-800'
        : 'bg-white border-slate-100'
    }`}
  >
    <View className="flex-row items-start justify-between mb-3">
      <View className="flex-1">
        <Text
          className={`text-lg font-bold mb-1 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          {project.name}
        </Text>
        <Text
          className={`font-medium ${
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          {project.description}
        </Text>
      </View>
      {project.award && (
        <View className="px-3 py-1 bg-amber-100 rounded-lg">
          <Text className="text-amber-700 font-bold text-xs">
            🏆 {project.award}
          </Text>
        </View>
      )}
    </View>
    <View className="flex-row flex-wrap gap-2">
      {project.tech.map((tech: string) => (
        <View
          key={tech}
          className={`px-3 py-1 rounded-lg ${
            isDarkMode ? 'bg-slate-800' : 'bg-slate-50'
          }`}
        >
          <Text
            className={`text-xs font-bold ${
              isDarkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {tech}
          </Text>
        </View>
      ))}
    </View>
  </Animated.View>
);

interface AchievementCardProps {
  achievement: any;
  isDarkMode: boolean;
  delay: number;
}

const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  isDarkMode,
  delay,
}) => (
  <Animated.View
    entering={FadeInDown.delay(delay)}
    className={`p-5 rounded-2xl border mb-4 flex-row items-center ${
      isDarkMode
        ? 'bg-slate-900 border-slate-800'
        : 'bg-white border-slate-100'
    }`}
  >
    <View className="w-12 h-12 bg-amber-100 rounded-2xl items-center justify-center">
      <Text className="text-2xl">{achievement.icon}</Text>
    </View>
    <View className="flex-1 ml-4">
      <Text
        className={`text-lg font-bold mb-1 ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}
      >
        {achievement.title}
      </Text>
      <Text
        className={`font-medium ${
          isDarkMode ? 'text-slate-400' : 'text-slate-500'
        }`}
      >
        {achievement.description}
      </Text>
    </View>
    <Text
      className={`font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}
    >
      {achievement.date}
    </Text>
  </Animated.View>
);

export default ProfileScreen;
