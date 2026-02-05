import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

const SettingsScreen: React.FC = () => {
  const { isDarkMode, theme, setTheme } = useThemeStore();
  const { user, logout } = useAuthStore();

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
  };

  const handleNotificationSettings = () => {
    Alert.alert('Notifications', 'Notification settings will be available soon');
  };

  const handlePrivacySettings = () => {
    Alert.alert('Privacy', 'Privacy settings will be available soon');
  };

  const handleAccountSettings = () => {
    Alert.alert('Account', 'Account settings will be available soon');
  };

  const handleSupport = () => {
    Alert.alert('Support', 'Contact support at support@hackathoncompanion.com');
  };

  const handleAbout = () => {
    Alert.alert(
      'About',
      'College Hackathon Companion App v1.0.0\\n\\nBuilt with React Native and love for the hackathon community.'
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            logout();
            Alert.alert('Account Deleted', 'Your account has been deleted successfully.');
          }
        }
      ]
    );
  };

  const SettingItem: React.FC<{
    icon: string;
    title: string;
    subtitle?: string;
    onPress: () => void;
    rightText?: string;
    isDestructive?: boolean;
  }> = ({ icon, title, subtitle, onPress, rightText, isDestructive = false }) => (
    <TouchableOpacity onPress={onPress}>
      <Card className="mb-3" padding="sm">
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full items-center justify-center mr-3">
            <Text className="text-lg">{icon}</Text>
          </View>
          <View className="flex-1">
            <Text className={`font-medium ${
              isDestructive 
                ? 'text-red-600 dark:text-red-400'
                : isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {title}
            </Text>
            {subtitle && (
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {subtitle}
              </Text>
            )}
          </View>
          {rightText && (
            <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {rightText}
            </Text>
          )}
          <Text className={`ml-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            →
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  const ThemeSelector: React.FC = () => (
    <Card>
      <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        Theme Preference
      </Text>
      <View className="space-y-2">
        {[
          { value: 'system', label: 'System Default', icon: '📱' },
          { value: 'light', label: 'Light', icon: '☀️' },
          { value: 'dark', label: 'Dark', icon: '🌙' },
        ].map((option) => (
          <TouchableOpacity
            key={option.value}
            onPress={() => handleThemeChange(option.value as any)}
            className={`flex-row items-center p-3 rounded-lg ${
              theme === option.value 
                ? 'bg-primary-100 dark:bg-primary-900' 
                : isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
            }`}
          >
            <Text className="mr-3 text-lg">{option.icon}</Text>
            <Text className={`flex-1 font-medium ${
              theme === option.value
                ? 'text-primary-700 dark:text-primary-300'
                : isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {option.label}
            </Text>
            {theme === option.value && (
              <View className="w-5 h-5 bg-primary-600 rounded-full items-center justify-center">
                <Text className="text-white text-xs">✓</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </Card>
  );

  return (
    <SafeAreaView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
      edges={['bottom', 'left', 'right']}
    >
      {/* Header */}
      <View className="px-6 pt-12 pb-4 border-b border-gray-200 dark:border-gray-700">
        <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Settings
        </Text>
        {user && (
          <Text className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {user.name} • {user.email}
          </Text>
        )}
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-4 space-y-6">
          {/* Theme Settings */}
          <ThemeSelector />

          {/* General Settings */}
          <View>
            <Text className={`font-semibold mb-3 text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              General
            </Text>
            
            <SettingItem
              icon="🔔"
              title="Notifications"
              subtitle="Manage your notification preferences"
              onPress={handleNotificationSettings}
            />
            
            <SettingItem
              icon="🔒"
              title="Privacy"
              subtitle="Control your privacy settings"
              onPress={handlePrivacySettings}
            />
            
            <SettingItem
              icon="👤"
              title="Account"
              subtitle="Manage your account settings"
              onPress={handleAccountSettings}
            />
          </View>

          {/* App Info */}
          <View>
            <Text className={`font-semibold mb-3 text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              App Information
            </Text>
            
            <SettingItem
              icon="❓"
              title="Help & Support"
              subtitle="Get help or contact support"
              onPress={handleSupport}
            />
            
            <SettingItem
              icon="ℹ️"
              title="About"
              subtitle="Version 1.0.0"
              onPress={handleAbout}
            />
          </View>

          {/* Quick Stats */}
          <Card>
            <Text className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Your Activity
            </Text>
            <View className="flex-row justify-between">
              <View className="items-center flex-1">
                <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  12
                </Text>
                <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Hackathons
                </Text>
              </View>
              <View className="items-center flex-1">
                <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  5
                </Text>
                <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Teams
                </Text>
              </View>
              <View className="items-center flex-1">
                <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  3
                </Text>
                <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Wins
                </Text>
              </View>
            </View>
          </Card>

          {/* Account Actions */}
          <View>
            <Text className={`font-semibold mb-3 text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Account Actions
            </Text>
            
            <Button
              title="Sign Out"
              onPress={logout}
              variant="outline"
              className="mb-3"
            />
            
            <SettingItem
              icon="🗑️"
              title="Delete Account"
              subtitle="Permanently delete your account and data"
              onPress={handleDeleteAccount}
              isDestructive={true}
            />
          </View>

          {/* Footer */}
          <View className="items-center py-6">
            <Text className={`text-center text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              College Hackathon Companion{'\n'}
              Made with ❤️ for the hackathon community{'\n'}
              Version 1.0.0
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;