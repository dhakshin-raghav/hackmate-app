import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Trophy, Users, Settings } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { Pressable, View, Platform, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../stores/themeStore';

// Screens (Keeping your existing imports)
import CollegeHubScreen from '../screens/collegeHub/CollegeHubScreen';
import HackathonsScreen from '../screens/hackathons/HackathonsScreen';
import HomeScreen from '../screens/main/HomeScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';

const { width } = Dimensions.get('window');
const TAB_BAR_WIDTH = width - 40; // 20 margin on each side

const Tab = createBottomTabNavigator();

const TabNavigator: React.FC = () => {
  const { isDarkMode } = useThemeStore();

  return (
    <View style={{ flex: 1, backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc' }}>
      <Tab.Navigator
        tabBar={(props) => <CustomTabBar {...props} isDarkMode={isDarkMode} />}
        screenOptions={{ headerShown: false }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Hackathons" component={HackathonsScreen} />
        <Tab.Screen name="CollegeHub" component={CollegeHubScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </View>
  );
};

const CustomTabBar = ({ state, descriptors, navigation, isDarkMode }: any) => {
  const insets = useSafeAreaInsets();
  const numTabs = state.routes.length;
  const tabWidth = (TAB_BAR_WIDTH - 20) / numTabs; // Padding compensation

  // Shared value for the sliding background position
  const translateX = useSharedValue(0);

  // Update position when index changes
  React.useEffect(() => {
    translateX.value = withSpring(state.index * tabWidth, {
      damping: 30,
      stiffness: 150,
    });
  }, [state.index, tabWidth]);

  const slidingStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      style={{
        position: 'absolute',
        bottom: Platform.OS === 'ios' ? insets.bottom : 20,
        left: 20,
        right: 20,
        height: 64,
        backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
        borderRadius: 32,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        // Premium Shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: isDarkMode ? 0.4 : 0.08,
        shadowRadius: 15,
        elevation: 8,
        borderWidth: 1,
        borderColor: isDarkMode ? '#334155' : '#f1f5f9',
      }}
    >
      {/* The Delayed Sliding Background Pill */}
      <Animated.View
        style={[
          slidingStyle,
          {
            position: 'absolute',
            left: 10, // Matching padding
            width: tabWidth,
            height: 44,
            backgroundColor: isDarkMode ? '#3b82f625' : '#eff6ff',
            borderRadius: 22,
            zIndex: 0,
          },
        ]}
      />

      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TabIcon
            key={route.key}
            route={route.name}
            isFocused={isFocused}
            onPress={onPress}
            isDarkMode={isDarkMode}
          />
        );
      })}
    </View>
  );
};

const TabIcon = ({ route, isFocused, onPress, isDarkMode }: any) => {
  // Reduced scale animation for professional feel
  const scale = useSharedValue(1);

  React.useEffect(() => {
    scale.value = withSpring(isFocused ? 1.08 : 1, { damping: 30, stiffness: 150 });
  }, [isFocused]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const activeColor = '#3b82f6';
  const inactiveColor = isDarkMode ? '#94a3b8' : '#64748b';

  const IconComponent = useMemo(() => {
    const size = 20;
    const strokeWidth = isFocused ? 2.5 : 1.8;
    const color = isFocused ? activeColor : inactiveColor;

    switch (route) {
      case 'Home': return <Home color={color} size={size} strokeWidth={strokeWidth} />;
      case 'Hackathons': return <Trophy color={color} size={size} strokeWidth={strokeWidth} />;
      case 'CollegeHub': return <Users color={color} size={size} strokeWidth={strokeWidth} />;
      case 'Settings': return <Settings color={color} size={size} strokeWidth={strokeWidth} />;
    }
  }, [route, isFocused, isDarkMode]);

  return (
    <Pressable onPress={onPress} style={{ flex: 1, alignItems: 'center', zIndex: 1 }}>
      <Animated.View style={[iconStyle, { padding: 10 }]}>
        {IconComponent}
      </Animated.View>
    </Pressable>
  );
};

export default TabNavigator;