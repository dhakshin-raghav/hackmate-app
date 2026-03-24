import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  RefreshControl, 
  Dimensions, 
  NativeScrollEvent,
  NativeSyntheticEvent
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { 
  MessageSquare, 
  BookOpen, 
  GraduationCap, 
  Briefcase, 
  Plus, 
  Clock 
} from 'lucide-react-native';
import Animated, { 
  FadeInDown, 
  FadeInRight, 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring 
} from 'react-native-reanimated';

// Store Imports
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';

const { width } = Dimensions.get('window');
const TAB_WIDTH = (width - 48) / 3; // 48 = padding horizontal 24 * 2

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// --- INTERFACES ---
interface Request {
  id: string;
  user: { name: string; major: string; graduationYear: number };
  title: string;
  description: string;
  hackathon: { title: string };
  experienceLevel: string;
  teamSize: number;
  currentTeamSize: number;
  skills: string[];
  postedTime: string;
}

interface Team {
  id: string;
  name: string;
  members: { id: string; name: string }[];
  techStack: string[];
  status: string;
}

const CollegeHubScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);
  
  // Tab State
  const [activeTab, setActiveTab] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const translateX = useSharedValue(0);

  // Data State
  const [requests, setRequests] = useState<Request[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);

  const tabs = ['Teams', 'Requests', 'Resources'];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    // Mock Data Injection
    setRequests([
      {
        id: '1',
        user: { name: 'Sarah Chen', major: 'CS', graduationYear: 2026 },
        title: 'Need AI Engineer for Google Challenge',
        description: 'Building a vision-based accessibility tool.',
        hackathon: { title: 'Google AI Sprint' },
        experienceLevel: 'Pro',
        teamSize: 4,
        currentTeamSize: 2,
        skills: ['Python', 'TensorFlow'],
        postedTime: '2h ago'
      },
      {
        id: '2',
        user: { name: 'Alex Rivera', major: 'Design', graduationYear: 2025 },
        title: 'Frontend Dev for FinTech App',
        description: 'We have the backend ready in Go. Need a React Native wizard.',
        hackathon: { title: 'Stripe FinTech Hack' },
        experienceLevel: 'Intermediate',
        teamSize: 3,
        currentTeamSize: 1,
        skills: ['React Native', 'Figma'],
        postedTime: '5h ago'
      }
    ]);

    setTeams([
      {
        id: 't1',
        name: 'Neural Ninjas',
        members: [{ id: 'm1', name: 'Sarah' }, { id: 'm2', name: 'Mike' }],
        techStack: ['Python', 'Django', 'React'],
        status: 'Formed'
      },
      {
        id: 't2',
        name: 'BlockBusters',
        members: [{ id: 'm4', name: 'David' }, { id: 'm5', name: 'You' }],
        techStack: ['Solidity', 'Web3.js'],
        status: 'Recruiting'
      }
    ]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => { loadData(); setRefreshing(false); }, 1000);
  };

  // Handle Tab Press
  const handleTabPress = (index: number) => {
    setActiveTab(index);
    translateX.value = withSpring(index * TAB_WIDTH);
    scrollRef.current?.scrollTo({ x: index * width, animated: true });
  };

  // Handle Scroll End (Swiping)
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setActiveTab(index);
    translateX.value = withSpring(index * TAB_WIDTH);
  };

  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <SafeAreaView 
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      {/* --- HEADER --- */}
      <View className="px-6 py-4 flex-row justify-between items-center">
        <View>
          <View className="flex-row items-center mb-1">
            <View className="bg-blue-100 dark:bg-blue-900/30 px-2 py-0.5 rounded-md flex-row items-center">
               <GraduationCap size={14} color="#3b82f6" />
               <Text className="text-blue-600 dark:text-blue-400 font-bold text-[10px] uppercase tracking-widest ml-1.5">
                 University Network
               </Text>
            </View>
          </View>
          <Text className={`text-2xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {user?.college || 'Campus'} Hub
          </Text>
        </View>
        <TouchableOpacity 
          className={`w-12 h-12 rounded-2xl items-center justify-center border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}
          onPress={() => navigation.navigate('CreateTeammateRequest')}
        >
           <Plus size={24} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      {/* --- CUSTOM ANIMATED TABS --- */}
      <View className="px-6 py-2">
        <View className={`flex-row p-1 rounded-2xl relative ${isDarkMode ? 'bg-slate-900' : 'bg-slate-100'}`}>
          {/* Animated Background Pill */}
          <Animated.View 
            style={[
              {
                position: 'absolute',
                top: 4,
                bottom: 4,
                left: 4,
                width: TAB_WIDTH - 2.5,
                borderRadius: 12,
                backgroundColor: isDarkMode ? '#1e293b' : 'white',
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
                elevation: 2,
              },
              animatedIndicatorStyle
            ]} 
          />
          
          {/* Tab Labels */}
          {tabs.map((tab, index) => (
            <TouchableOpacity
              key={tab}
              onPress={() => handleTabPress(index)}
              style={{ width: TAB_WIDTH }}
              className="py-3 items-center justify-center z-10"
            >
              <Text className={`font-bold text-xs ${
                activeTab === index 
                  ? (isDarkMode ? 'text-white' : 'text-slate-900') 
                  : 'text-slate-400'
              }`}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* --- SWIPEABLE CONTENT AREA --- */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        className="flex-1"
      >
        {/* TAB 1: TEAMS */}
        <View style={{ width, flex: 1 }}>
          <ScrollView 
            showsVerticalScrollIndicator={false} 
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100, paddingTop: 16 }}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3b82f6" />}
          >
            {teams.map((team, idx) => (
              <TeamCard key={team.id} team={team} index={idx} isDarkMode={isDarkMode} navigation={navigation} />
            ))}
          </ScrollView>
        </View>

        {/* TAB 2: REQUESTS */}
        <View style={{ width, flex: 1 }}>
          <ScrollView 
            showsVerticalScrollIndicator={false} 
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100, paddingTop: 16 }}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3b82f6" />}
          >
            {requests.map((req, idx) => (
              <TeammateCard key={req.id} req={req} index={idx} isDarkMode={isDarkMode} navigation={navigation} />
            ))}
          </ScrollView>
        </View>

        {/* TAB 3: RESOURCES */}
        <View style={{ width, flex: 1 }}>
          <ScrollView 
            showsVerticalScrollIndicator={false} 
            contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingBottom: 100 }}
          >
            <ResourcesPlaceholder isDarkMode={isDarkMode} navigation={navigation} />
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// --- SUB-COMPONENTS ---

const TeammateCard = ({ req, index, isDarkMode, navigation }: any) => (
  <Animated.View 
    entering={FadeInDown.delay(index * 100)}
    className={`mb-5 p-5 rounded-[32px] border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/40'}`}
  >
    <View className="flex-row justify-between items-start mb-4">
      <View className="flex-row items-center">
        <View className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl items-center justify-center mr-3">
          <Text className="text-indigo-600 dark:text-indigo-400 font-black text-lg">{req.user.name[0]}</Text>
        </View>
        <View>
          <Text className={`font-black text-base ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{req.user.name}</Text>
          <Text className="text-slate-400 text-xs font-medium">{req.user.major} • '{req.user.graduationYear}</Text>
        </View>
      </View>
      <View className="bg-amber-100 px-3 py-1 rounded-lg">
        <Text className="text-amber-700 font-bold text-[10px] uppercase">{req.experienceLevel}</Text>
      </View>
    </View>
    <Text className={`text-xl font-black mb-3 leading-6 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{req.title}</Text>
    <View className={`p-4 rounded-2xl mb-4 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
       <View className="flex-row items-center mb-2">
          <Briefcase size={14} color="#3b82f6" />
          <Text className="text-blue-600 font-bold text-xs uppercase ml-2" numberOfLines={1}>{req.hackathon.title}</Text>
       </View>
       <Text className={`text-xs leading-5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`} numberOfLines={3}>{req.description}</Text>
    </View>
    <View className="flex-row flex-wrap gap-2 mb-5">
      {req.skills.map((skill: string, i: number) => (
        <View key={i} className={`px-2.5 py-1 rounded-md ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
          <Text className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{skill}</Text>
        </View>
      ))}
    </View>
    <View className={`pt-4 border-t flex-row justify-between items-center ${isDarkMode ? 'border-slate-800' : 'border-slate-50'}`}>
       <View className="flex-row items-center"><Clock size={12} color="#94a3b8" /><Text className="text-slate-400 text-xs font-medium ml-1.5">{req.postedTime}</Text></View>
       <TouchableOpacity 
         className="bg-blue-600 px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/30 flex-row items-center"
         onPress={() => navigation.navigate('TeammateRequestDetail', { requestId: req.id })}
       >
          <Text className="text-white font-bold text-xs mr-2">Join Team</Text>
          <View className="bg-white/20 px-1.5 rounded-md"><Text className="text-white text-[10px] font-bold">{req.currentTeamSize}/{req.teamSize}</Text></View>
       </TouchableOpacity>
    </View>
  </Animated.View>
);

const TeamCard = ({ team, index, isDarkMode, navigation }: any) => (
  <Animated.View 
    entering={FadeInRight.delay(index * 100)}
    className={`mb-5 p-6 rounded-[32px] border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/40'}`}
  >
    <View className="flex-row justify-between items-center mb-6">
      <Text className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{team.name}</Text>
      <View className={`px-3 py-1 rounded-lg ${team.status === 'Formed' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-blue-100 dark:bg-blue-900/30'}`}>
        <Text className={`font-bold text-[10px] uppercase ${team.status === 'Formed' ? 'text-green-700 dark:text-green-300' : 'text-blue-700 dark:text-blue-300'}`}>{team.status}</Text>
      </View>
    </View>
    <View className="flex-row mb-6 pl-2">
      {team.members.map((m: any, i: number) => (
        <View key={m.id} className={`w-10 h-10 rounded-xl border-2 border-white dark:border-slate-900 items-center justify-center ${i !== 0 ? '-ml-4' : ''} ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
           <Text className={`font-bold text-xs ${isDarkMode ? 'text-white' : 'text-slate-600'}`}>{m.name[0]}</Text>
        </View>
      ))}
      <View className={`w-10 h-10 rounded-xl border-2 border-white dark:border-slate-900 items-center justify-center -ml-4 border-dashed ${isDarkMode ? 'bg-slate-800 border-slate-600' : 'bg-slate-50 border-slate-300'}`}>
         <Plus size={16} color={isDarkMode ? '#94a3b8' : '#64748b'} />
      </View>
    </View>
    <View className="flex-row gap-2 mb-6 flex-wrap">
       {team.techStack.map((tech: string) => (
         <View key={tech} className={`px-3 py-1.5 rounded-lg ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}><Text className={`font-bold text-[10px] uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{tech}</Text></View>
       ))}
    </View>
    <View className="flex-row gap-3">
       <TouchableOpacity 
         className="flex-1 bg-blue-600 h-12 rounded-2xl flex-row items-center justify-center shadow-lg shadow-blue-500/20"
         onPress={() => navigation.navigate('Chat', { userId: team.id, userName: team.name })}
       >
          <MessageSquare size={16} color="white" />
          <Text className="text-white font-bold ml-2">Chat</Text>
       </TouchableOpacity>
       <TouchableOpacity 
         className={`flex-1 h-12 rounded-2xl border flex-row items-center justify-center ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}
         onPress={() => navigation.navigate('TeamDetail', { teamId: team.id })}
       >
          <Text className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Manage</Text>
       </TouchableOpacity>
    </View>
  </Animated.View>
);

const ResourcesPlaceholder = ({ isDarkMode, navigation }: any) => (
  <TouchableOpacity 
    className="items-center justify-center h-64"
    onPress={() => navigation.navigate('Resources')}
  >
    <View className={`w-24 h-24 rounded-[30px] items-center justify-center mb-6 ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
       <BookOpen size={40} color="#3b82f6" />
    </View>
    <Text className={`text-2xl font-black mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Curated Resources</Text>
    <Text className="text-slate-500 text-center px-10 leading-6">Tap to explore study materials</Text>
  </TouchableOpacity>
);

export default CollegeHubScreen;