import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { useAppStore } from '../../stores/appStore';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

const CollegeHubScreen: React.FC = () => {
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();
  const { 
    teammateRequests, 
    teams, 
    setTeammateRequests,
    setTeams 
  } = useAppStore();
  
  const [activeTab, setActiveTab] = useState<'requests' | 'teams' | 'resources'>('requests');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadCollegeHubData();
  }, []);

  const loadCollegeHubData = async () => {
    // Mock data - replace with actual API calls
    const mockRequests = [
      {
        id: '1',
        userId: '2',
        user: {
          id: '2',
          name: 'Sarah Chen',
          email: 'sarah@mit.edu',
          college: 'MIT',
          graduationYear: 2026,
          major: 'Computer Science',
          avatar: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=16a34a&color=fff',
          skills: ['React', 'Python', 'AI/ML'],
        },
        title: 'Looking for AI/ML Expert for FinTech Hackathon',
        description: 'Need someone with strong machine learning background to help build a fraud detection system. Experience with TensorFlow or PyTorch preferred.',
        hackathonId: '3',
        hackathon: {
          id: '3',
          title: 'FinTech Revolution 2026',
          platform: 'HackerEarth',
          description: 'Revolutionize financial services',
          startDate: '2026-05-10',
          endDate: '2026-05-12',
          prize: 75000,
          location: 'In-person' as const,
          themes: ['FinTech', 'AI'],
          eligibility: ['Students'],
          status: 'Upcoming' as const,
          externalUrl: 'https://hackerearth.com/fintech',
        },
        requiredSkills: ['Machine Learning', 'Python', 'TensorFlow'],
        preferredSkills: ['FinTech', 'Data Science'],
        teamSize: 4,
        currentTeamSize: 2,
        experienceLevel: 'Intermediate' as const,
        deadline: '2026-04-15',
        postedDate: '2026-02-01',
        interestedUsers: [],
        status: 'Open' as const,
      },
      {
        id: '2',
        userId: '3',
        user: {
          id: '3',
          name: 'Alex Rodriguez',
          email: 'alex@mit.edu',
          college: 'MIT',
          graduationYear: 2025,
          major: 'Electrical Engineering',
          avatar: 'https://ui-avatars.com/api/?name=Alex+Rodriguez&background=2563eb&color=fff',
          skills: ['React Native', 'IoT', 'Hardware'],
        },
        title: 'Frontend Developer for Healthcare App',
        description: 'Building a mobile app for patient monitoring. Looking for someone skilled in React Native and UI/UX design.',
        hackathonId: '4',
        hackathon: {
          id: '4',
          title: 'Healthcare Innovation Hub',
          platform: 'Devpost',
          description: 'Healthcare solutions',
          startDate: '2026-06-01',
          endDate: '2026-06-03',
          prize: 40000,
          location: 'Online' as const,
          themes: ['Healthcare'],
          eligibility: ['Students'],
          status: 'Upcoming' as const,
          externalUrl: 'https://devpost.com/healthcare',
        },
        requiredSkills: ['React Native', 'JavaScript', 'UI/UX'],
        preferredSkills: ['Healthcare', 'Mobile Development'],
        teamSize: 3,
        currentTeamSize: 1,
        experienceLevel: 'Beginner' as const,
        deadline: '2026-05-20',
        postedDate: '2026-01-28',
        interestedUsers: ['1'],
        status: 'Open' as const,
      },
    ];

    const mockTeams = [
      {
        id: '1',
        name: 'AI Innovators',
        hackathonId: '1',
        hackathon: {
          id: '1',
          title: 'AI Innovation Challenge 2026',
          platform: 'Devpost',
          description: 'AI applications',
          startDate: '2026-03-15',
          endDate: '2026-03-17',
          prize: 50000,
          location: 'Online' as const,
          themes: ['AI/ML'],
          eligibility: ['Students'],
          status: 'Upcoming' as const,
          externalUrl: 'https://devpost.com/ai-challenge',
        },
        members: [
          {
            id: '1',
            name: user?.name || 'John Doe',
            email: user?.email || 'john@mit.edu',
            college: 'MIT',
            graduationYear: 2025,
            major: 'Computer Science',
            avatar: user?.avatar || 'https://ui-avatars.com/api/?name=John+Doe&background=2563eb&color=fff',
            skills: ['React', 'TypeScript', 'Python'],
          },
          {
            id: '4',
            name: 'Emma Wilson',
            email: 'emma@mit.edu',
            college: 'MIT',
            graduationYear: 2026,
            major: 'Data Science',
            avatar: 'https://ui-avatars.com/api/?name=Emma+Wilson&background=7c3aed&color=fff',
            skills: ['Python', 'Machine Learning', 'Data Analysis'],
          },
        ],
        description: 'Building an AI-powered study assistant for students',
        techStack: ['Python', 'TensorFlow', 'React', 'Node.js'],
        status: 'Formed' as const,
        createdDate: '2026-01-20',
      },
    ];
    
    setTeammateRequests(mockRequests);
    setTeams(mockTeams);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCollegeHubData();
    setRefreshing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getExperienceLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Advanced':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const renderTeammateRequests = () => (
    <View>
      <View className="flex-row items-center justify-between mb-4">
        <Text className={`text-lg font-semibold ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Teammate Requests
        </Text>
        <Button
          title="+ Post Request"
          onPress={() => {}}
          variant="primary"
          size="sm"
        />
      </View>

      {teammateRequests.map((request) => (
        <Card key={request.id} className="mb-4">
          <View className="space-y-3">
            {/* User Info */}
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-primary-600 rounded-full items-center justify-center mr-3">
                <Text className="text-white font-medium">
                  {request.user.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <View className="flex-1">
                <Text className={`font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {request.user.name}
                </Text>
                <Text className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {request.user.major} • {request.user.graduationYear}
                </Text>
              </View>
              <View className={`px-2 py-1 rounded-full ${getExperienceLevelColor(request.experienceLevel)}`}>
                <Text className="text-xs font-medium">
                  {request.experienceLevel}
                </Text>
              </View>
            </View>

            {/* Request Title */}
            <Text className={`font-bold text-lg ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {request.title}
            </Text>

            {/* Description */}
            <Text className={`${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {request.description}
            </Text>

            {/* Hackathon Info */}
            <View className="bg-primary-50 dark:bg-primary-950 p-3 rounded-lg">
              <Text className={`font-medium text-sm ${
                isDarkMode ? 'text-primary-200' : 'text-primary-800'
              }`}>
                For: {request.hackathon.title}
              </Text>
              <Text className={`text-sm ${
                isDarkMode ? 'text-primary-300' : 'text-primary-600'
              }`}>
                Prize: ${request.hackathon.prize.toLocaleString()}
              </Text>
            </View>

            {/* Skills */}
            <View>
              <Text className={`text-sm font-medium mb-2 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Required Skills:
              </Text>
              <View className="flex-row flex-wrap">
                {request.requiredSkills.map((skill, index) => (
                  <View 
                    key={index}
                    className="bg-red-100 dark:bg-red-900 px-2 py-1 rounded-full mr-2 mb-1"
                  >
                    <Text className="text-xs font-medium text-red-700 dark:text-red-300">
                      {skill}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Team Info */}
            <View className="flex-row items-center justify-between">
              <View>
                <Text className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Team: {request.currentTeamSize}/{request.teamSize} members
                </Text>
                <Text className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Deadline: {formatDate(request.deadline)}
                </Text>
              </View>
              
              <Button
                title="Express Interest"
                onPress={() => {}}
                variant="primary"
                size="sm"
              />
            </View>
          </View>
        </Card>
      ))}
    </View>
  );

  const renderTeams = () => (
    <View>
      <View className="flex-row items-center justify-between mb-4">
        <Text className={`text-lg font-semibold ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Your Teams
        </Text>
        <Button
          title="+ Create Team"
          onPress={() => {}}
          variant="secondary"
          size="sm"
        />
      </View>

      {teams.map((team) => (
        <Card key={team.id} className="mb-4">
          <View className="space-y-3">
            {/* Team Header */}
            <View className="flex-row items-center justify-between">
              <Text className={`font-bold text-lg ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {team.name}
              </Text>
              <View className="bg-green-100 dark:bg-green-900 px-3 py-1 rounded-full">
                <Text className="text-green-700 dark:text-green-300 text-xs font-medium">
                  {team.status}
                </Text>
              </View>
            </View>

            {/* Description */}
            <Text className={`${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {team.description}
            </Text>

            {/* Hackathon Info */}
            <View className="bg-secondary-50 dark:bg-secondary-950 p-3 rounded-lg">
              <Text className={`font-medium ${
                isDarkMode ? 'text-secondary-200' : 'text-secondary-800'
              }`}>
                {team.hackathon.title}
              </Text>
              <Text className={`text-sm ${
                isDarkMode ? 'text-secondary-300' : 'text-secondary-600'
              }`}>
                {formatDate(team.hackathon.startDate)} - {formatDate(team.hackathon.endDate)}
              </Text>
            </View>

            {/* Members */}
            <View>
              <Text className={`text-sm font-medium mb-2 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Team Members ({team.members.length}):
              </Text>
              <View className="space-y-2">
                {team.members.map((member, index) => (
                  <View key={member.id} className="flex-row items-center">
                    <View className="w-8 h-8 bg-primary-600 rounded-full items-center justify-center mr-3">
                      <Text className="text-white text-xs font-medium">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </Text>
                    </View>
                    <View className="flex-1">
                      <Text className={`font-medium ${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {member.name}
                      </Text>
                      <Text className={`text-xs ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {member.skills.slice(0, 3).join(', ')}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* Tech Stack */}
            <View>
              <Text className={`text-sm font-medium mb-2 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Tech Stack:
              </Text>
              <View className="flex-row flex-wrap">
                {team.techStack.map((tech, index) => (
                  <View 
                    key={index}
                    className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded-full mr-2 mb-1"
                  >
                    <Text className="text-xs font-medium text-blue-700 dark:text-blue-300">
                      {tech}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Actions */}
            <View className="flex-row space-x-3 pt-2">
              <Button
                title="View Details"
                onPress={() => {}}
                variant="outline"
                size="sm"
                className="flex-1"
              />
              <Button
                title="Team Chat"
                onPress={() => {}}
                variant="primary"
                size="sm"
                className="flex-1"
              />
            </View>
          </View>
        </Card>
      ))}

      {teams.length === 0 && (
        <View className="items-center py-12">
          <Text className="text-6xl mb-4">👥</Text>
          <Text className={`text-lg font-medium mb-2 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            No teams yet
          </Text>
          <Text className={`text-center mb-4 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Create a team or join teammate requests to get started
          </Text>
          <Button
            title="Browse Teammate Requests"
            onPress={() => setActiveTab('requests')}
            variant="primary"
            size="sm"
          />
        </View>
      )}
    </View>
  );

  const renderResources = () => (
    <View>
      <View className="flex-row items-center justify-between mb-4">
        <Text className={`text-lg font-semibold ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Shared Resources
        </Text>
        <Button
          title="+ Share Resource"
          onPress={() => {}}
          variant="accent"
          size="sm"
        />
      </View>

      <View className="items-center py-12">
        <Text className="text-6xl mb-4">📚</Text>
        <Text className={`text-lg font-medium mb-2 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Coming Soon
        </Text>
        <Text className={`text-center ${
          isDarkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Resource sharing feature will be available soon
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
      edges={['bottom', 'left', 'right']}
    >
      {/* Header */}
      <View className="px-6 pt-12 pb-4 border-b border-gray-200 dark:border-gray-700">
        <Text className={`text-xl font-bold ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          {user?.college} Hub
        </Text>
        <Text className={`text-sm ${
          isDarkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Connect with your college peers
        </Text>
      </View>

      {/* Tabs */}
      <View className="flex-row px-6 py-3 border-b border-gray-200 dark:border-gray-700">
        {(['requests', 'teams', 'resources'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg mr-3 ${
              activeTab === tab 
                ? 'bg-primary-600' 
                : isDarkMode ? 'bg-gray-800' : 'bg-gray-200'
            }`}
          >
            <Text className={`font-medium ${
              activeTab === tab 
                ? 'text-white' 
                : isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {tab === 'requests' ? 'Requests' : tab === 'teams' ? 'Teams' : 'Resources'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView 
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="px-6 py-4">
          {activeTab === 'requests' && renderTeammateRequests()}
          {activeTab === 'teams' && renderTeams()}
          {activeTab === 'resources' && renderResources()}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CollegeHubScreen;