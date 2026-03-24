import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const { user, logout, updateProfile } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'activity'>('overview');

  if (!user) return null;

  const handleEditProfile = () => {
    navigation.navigate('EditProfile');
  };

  const handleLogout = () => {
    logout();
  };

  const renderOverview = () => (
    <View className="space-y-4">
      {/* Stats Cards */}
      <View className="flex-row space-x-3">
        <Card className="flex-1" padding="sm">
          <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            12
          </Text>
          <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Hackathons
          </Text>
        </Card>
        <Card className="flex-1" padding="sm">
          <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            5
          </Text>
          <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Teams
          </Text>
        </Card>
        <Card className="flex-1" padding="sm">
          <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            3
          </Text>
          <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Wins
          </Text>
        </Card>
      </View>

      {/* Bio */}
      <Card>
        <Text className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          About
        </Text>
        <Text className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          {user.bio || 'No bio available. Add one to tell others about yourself!'}
        </Text>
      </Card>

      {/* Education */}
      <Card>
        <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Education
        </Text>
        <View className="flex-row items-center">
          <View className="w-12 h-12 bg-primary-600 rounded-lg items-center justify-center mr-3">
            <Text className="text-white text-xl">🎓</Text>
          </View>
          <View className="flex-1">
            <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {user.college}
            </Text>
            <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {user.major} • Class of {user.graduationYear}
            </Text>
          </View>
        </View>
      </Card>

      {/* Achievements */}
      <Card>
        <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Recent Achievements
        </Text>
        <View className="space-y-3">
          <View className="flex-row items-center">
            <View className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full items-center justify-center mr-3">
              <Text className="text-yellow-600 text-sm">🏆</Text>
            </View>
            <View className="flex-1">
              <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                1st Place - AI Innovation Challenge
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                January 2026
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-center">
            <View className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full items-center justify-center mr-3">
              <Text className="text-green-600 text-sm">✅</Text>
            </View>
            <View className="flex-1">
              <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Team Leader - FinTech Hackathon
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                December 2025
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </View>
  );

  const renderSkills = () => (
    <View className="space-y-4">
      <Card>
        <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Technical Skills
        </Text>
        <View className="flex-row flex-wrap">
          {user.skills.map((skill, index) => (
            <View 
              key={index}
              className="bg-primary-100 dark:bg-primary-900 px-3 py-2 rounded-full mr-2 mb-2"
            >
              <Text className="text-primary-700 dark:text-primary-300 font-medium">
                {skill}
              </Text>
            </View>
          ))}
        </View>
        {user.skills.length === 0 && (
          <Text className={`text-center py-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            No skills added yet
          </Text>
        )}
      </Card>

      <Card>
        <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Skill Levels
        </Text>
        <View className="space-y-3">
          {['React', 'TypeScript', 'Python', 'AI/ML'].map((skill, index) => (
            <View key={skill} className="space-y-1">
              <View className="flex-row justify-between">
                <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {skill}
                </Text>
                <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {['Expert', 'Advanced', 'Intermediate', 'Beginner'][index]}
                </Text>
              </View>
              <View className={`w-full h-2 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <View 
                  className="h-full bg-primary-600 rounded-full"
                  style={{ width: `${[90, 75, 60, 40][index]}%` }}
                />
              </View>
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Interests
        </Text>
        <View className="flex-row flex-wrap">
          {['AI/ML', 'Web Development', 'Mobile Apps', 'Data Science', 'Blockchain'].map((interest, index) => (
            <View 
              key={index}
              className="bg-secondary-100 dark:bg-secondary-900 px-3 py-2 rounded-full mr-2 mb-2"
            >
              <Text className="text-secondary-700 dark:text-secondary-300 font-medium">
                {interest}
              </Text>
            </View>
          ))}
        </View>
      </Card>
    </View>
  );

  const renderActivity = () => (
    <View className="space-y-4">
      <Card>
        <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Recent Activity
        </Text>
        <View className="space-y-4">
          <View className="flex-row items-start">
            <View className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full items-center justify-center mr-3 mt-1">
              <Text className="text-green-600 text-sm">🏆</Text>
            </View>
            <View className="flex-1">
              <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Won AI Innovation Challenge
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Led a team of 4 to build an AI study assistant • 2 weeks ago
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-start">
            <View className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full items-center justify-center mr-3 mt-1">
              <Text className="text-blue-600 text-sm">👥</Text>
            </View>
            <View className="flex-1">
              <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Formed team for FinTech Hackathon
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                3 members • 1 month ago
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-start">
            <View className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full items-center justify-center mr-3 mt-1">
              <Text className="text-purple-600 text-sm">📝</Text>
            </View>
            <View className="flex-1">
              <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Posted teammate request
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Looking for frontend developer • 2 months ago
              </Text>
            </View>
          </View>
        </View>
      </Card>

      <Card>
        <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Hackathon History
        </Text>
        <View className="space-y-3">
          {[
            { name: 'AI Innovation Challenge 2026', result: '1st Place', date: 'Jan 2026', prize: '$50,000' },
            { name: 'FinTech Revolution 2025', result: '3rd Place', date: 'Dec 2025', prize: '$5,000' },
            { name: 'Healthcare Hackathon', result: 'Participant', date: 'Nov 2025', prize: '-' },
          ].map((hackathon, index) => (
            <View key={index} className="flex-row items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <View className="flex-1">
                <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {hackathon.name}
                </Text>
                <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {hackathon.result} • {hackathon.date}
                </Text>
              </View>
              <Text className={`font-bold ${
                hackathon.result.includes('1st') ? 'text-yellow-600' :
                hackathon.result.includes('2nd') ? 'text-gray-500' :
                hackathon.result.includes('3rd') ? 'text-orange-600' :
                'text-gray-400'
              }`}>
                {hackathon.prize}
              </Text>
            </View>
          ))}
        </View>
      </Card>
    </View>
  );

  return (
    <SafeAreaView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
      edges={['bottom', 'left', 'right']}
    >
      {/* Header */}
      <View className="px-6 pt-12 pb-4 border-b border-gray-200 dark:border-gray-700">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            <View className="w-16 h-16 bg-primary-600 rounded-2xl items-center justify-center mr-4">
              <Text className="text-white text-2xl font-bold">
                {user.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>
            <View className="flex-1">
              <Text className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {user.name}
              </Text>
              <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {user.email}
              </Text>
              <View className="flex-row items-center mt-1">
                <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {user.college} • {user.major}
                </Text>
              </View>
            </View>
          </View>
          
          <TouchableOpacity 
            onPress={handleEditProfile}
            className="p-2"
          >
            <Text className="text-xl">⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Social Links */}
        <View className="flex-row mt-4 space-x-3">
          {user.githubUrl && (
            <TouchableOpacity className="flex-row items-center bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg">
              <Text className="mr-2">📱</Text>
              <Text className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                GitHub
              </Text>
            </TouchableOpacity>
          )}
          {user.linkedinUrl && (
            <TouchableOpacity className="flex-row items-center bg-blue-100 dark:bg-blue-900 px-3 py-2 rounded-lg">
              <Text className="mr-2">💼</Text>
              <Text className={`text-sm font-medium ${isDarkMode ? 'text-blue-200' : 'text-blue-800'}`}>
                LinkedIn
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Tabs */}
      <View className="flex-row px-6 py-3 border-b border-gray-200 dark:border-gray-700">
        {(['overview', 'skills', 'activity'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg mr-3 ${
              activeTab === tab 
                ? 'bg-primary-600' 
                : isDarkMode ? 'bg-gray-800' : 'bg-gray-200'
            }`}
          >
            <Text className={`font-medium capitalize ${
              activeTab === tab 
                ? 'text-white' 
                : isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView className="flex-1">
        <View className="px-6 py-4">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'skills' && renderSkills()}
          {activeTab === 'activity' && renderActivity()}
        </View>
      </ScrollView>

      {/* Logout Button */}
      <View className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <Button
          title="Logout"
          onPress={handleLogout}
          variant="outline"
          className="mb-2"
        />
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;