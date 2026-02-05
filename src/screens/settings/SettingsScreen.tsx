import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Image, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  User,
  Moon,
  Sun,
  Smartphone,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Trash2,
  ChevronRight,
  CreditCard,
  Zap,
  Mail
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';

const SettingsScreen: React.FC = () => {
  const { isDarkMode, theme, setTheme } = useThemeStore();
  const { user, logout } = useAuthStore();

  // Handlers (kept functionality same, improved UX)
  const handleAlert = (title: string, msg: string) => Alert.alert(title, msg);

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action is irreversible. All your data will be lost.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => { logout(); } }
      ]
    );
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'}`}
      edges={['top']}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}
      >

        {/* --- PROFILE CARD SECTION --- */}
        <View className="px-6 pt-6 pb-8">
          <Text className={`text-3xl font-black mb-6 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Settings
          </Text>

          {/* Premium ID Card */}
          <View className="bg-blue-600 p-6 rounded-[32px] shadow-xl shadow-blue-600/30 overflow-hidden relative">
            {/* Background Decor */}
            <View className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />
            <View className="absolute -left-10 -bottom-10 w-32 h-32 bg-black/10 rounded-full" />

            <View className="flex-row items-center">
              <View className="w-16 h-16 bg-white rounded-full items-center justify-center border-4 border-blue-400">
                <Text className="text-blue-600 font-black text-2xl">
                  {user?.name?.[0] || 'U'}
                </Text>
              </View>
              <View className="ml-4 flex-1">
                <Text className="text-white text-xl font-bold">{user?.name || 'Guest User'}</Text>
                <Text className="text-blue-100 text-sm font-medium">{user?.email || 'Sign in to sync'}</Text>
                <View className="flex-row mt-2">
                  <View className="bg-blue-800/50 px-3 py-1 rounded-full">
                    <Text className="text-white text-[10px] font-bold uppercase tracking-wide">Student Plan</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* --- THEME SELECTOR (Visual Cards) --- */}
        <View className="px-6 mb-8">
          <Text className={`text-sm font-bold uppercase tracking-wider mb-4 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            Appearance
          </Text>
          <View className="flex-row gap-3">
            <ThemeCard
              active={theme === 'light'}
              onPress={() => setTheme('light')}
              icon={Sun}
              label="Light"
              isDarkMode={isDarkMode}
            />
            <ThemeCard
              active={theme === 'dark'}
              onPress={() => setTheme('dark')}
              icon={Moon}
              label="Dark"
              isDarkMode={isDarkMode}
            />
            <ThemeCard
              active={theme === 'system'}
              onPress={() => setTheme('system')}
              icon={Smartphone}
              label="System"
              isDarkMode={isDarkMode}
            />
          </View>
        </View>

        {/* --- SETTINGS GROUPS --- */}

        {/* Group 1: Account */}
        <SettingsGroup title="General" isDarkMode={isDarkMode}>
          <SettingsItem
            icon={User}
            color="#3b82f6"
            label="Personal Information"
            onPress={() => handleAlert('Profile', 'Edit profile coming soon')}
            isDarkMode={isDarkMode}
          />
          <SettingsItem
            icon={Bell}
            color="#f59e0b"
            label="Notifications"
            value="On"
            onPress={() => handleAlert('Notifications', 'Settings coming soon')}
            isDarkMode={isDarkMode}
          />
          <SettingsItem
            icon={Shield}
            color="#10b981"
            label="Privacy & Security"
            onPress={() => handleAlert('Privacy', 'Privacy settings coming soon')}
            isDarkMode={isDarkMode}
          />
        </SettingsGroup>

        {/* Group 2: App Info */}
        <SettingsGroup title="Support" isDarkMode={isDarkMode}>
          <SettingsItem
            icon={Zap}
            color="#8b5cf6"
            label="Upgrade to Pro"
            isBadge
            onPress={() => handleAlert('Premium', 'Upgrade flow')}
            isDarkMode={isDarkMode}
          />
          <SettingsItem
            icon={HelpCircle}
            color="#64748b"
            label="Help & FAQ"
            onPress={() => handleAlert('Help', 'Support center')}
            isDarkMode={isDarkMode}
          />
          <SettingsItem
            icon={Mail}
            color="#64748b"
            label="Contact Us"
            onPress={() => handleAlert('Contact', 'support@hackathon.com')}
            isDarkMode={isDarkMode}
            isLast
          />
        </SettingsGroup>

        {/* --- DANGER ZONE --- */}
        <View className="px-6 mt-4 mb-12">
          <TouchableOpacity
            onPress={logout}
            className={`flex-row items-center justify-center p-4 rounded-2xl mb-4 border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
          >
            <LogOut size={20} color={isDarkMode ? 'white' : 'black'} />
            <Text className={`font-bold ml-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Log Out</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleDeleteAccount}
            className="flex-row items-center justify-center p-2"
          >
            <Trash2 size={16} color="#ef4444" />
            <Text className="text-red-500 font-bold ml-2 text-sm">Delete Account</Text>
          </TouchableOpacity>

          <Text className="text-center text-slate-400 text-xs mt-6 font-medium">
            Version 1.0.0 (Build 204)
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

// --- SUB-COMPONENTS ---

const ThemeCard = ({ active, onPress, icon: Icon, label, isDarkMode }: any) => (
  <TouchableOpacity
    onPress={onPress}
    className={`flex-1 p-4 rounded-2xl border items-center justify-center ${active
      ? 'bg-blue-600 border-blue-600'
      : (isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200')
      }`}
  >
    <Icon size={24} color={active ? 'white' : (isDarkMode ? '#94a3b8' : '#64748b')} />
    <Text className={`mt-2 font-bold text-xs ${active ? 'text-white' : (isDarkMode ? 'text-slate-400' : 'text-slate-600')}`}>
      {label}
    </Text>
  </TouchableOpacity>
);

const SettingsGroup = ({ title, children, isDarkMode }: any) => (
  <View className="px-6 mb-6">
    <Text className={`text-sm font-bold uppercase tracking-wider mb-3 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
      {title}
    </Text>
    <View className={`rounded-[24px] overflow-hidden ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}>
      {children}
    </View>
  </View>
);

const SettingsItem = ({ icon: Icon, color, label, value, onPress, isDarkMode, isLast, isBadge }: any) => (
  <TouchableOpacity
    onPress={onPress}
    className={`flex-row items-center p-4 ${!isLast ? 'border-b' : ''} ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}
  >
    <View
      style={{ backgroundColor: color + '15' }} // 15 = 10% opacity hex
      className="w-10 h-10 rounded-full items-center justify-center mr-4"
    >
      <Icon size={20} color={color} />
    </View>

    <View className="flex-1">
      <Text className={`font-bold text-base ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{label}</Text>
    </View>

    {value && (
      <Text className={`font-medium mr-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{value}</Text>
    )}

    {isBadge && (
      <View className="bg-purple-100 px-2 py-0.5 rounded-md mr-2">
        <Text className="text-purple-700 text-[10px] font-black uppercase">NEW</Text>
      </View>
    )}

    <ChevronRight size={20} color={isDarkMode ? '#475569' : '#cbd5e1'} />
  </TouchableOpacity>
);

export default SettingsScreen;