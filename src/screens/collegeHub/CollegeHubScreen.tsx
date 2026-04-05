import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { teamsApi } from '../../services/teamsApi';
import { Team } from '../../types/api';
import { useToastStore } from '../../stores/toastStore';
import { useAuthStore } from '../../stores/authStore';

interface CollegeHubScreenProps {
  navigation: any;
}

const CollegeHubScreen: React.FC<CollegeHubScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();
  const { push } = useToastStore();

  const [source, setSource] = useState('unstop');
  const [hackathonId, setHackathonId] = useState('1670787');
  const [teams, setTeams] = useState<Team[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [sameCollegeOnly, setSameCollegeOnly] = useState(true);

  const onDiscover = useCallback(async (targetPage = 1, reset = true) => {
    if (!source || !hackathonId) {
      push({ type: 'error', title: 'Missing details', description: 'Please enter source and hackathon ID.' });
      return;
    }

    if (reset) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const response = await teamsApi.discover({ source, hackathonId, page: targetPage, limit: 20 });
      setPage(targetPage);
      setHasNext(response.hasNextPage);
      setTeams((prev) => (reset ? response.items : [...prev, ...response.items]));

      if (reset) {
        push({ type: 'success', title: 'Teams loaded', description: `${response.items.length} teams found.` });
      }
    } catch (error) {
      push({ type: 'error', title: 'Could not discover teams', description: error instanceof Error ? error.message : 'Try again' });
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [hackathonId, push, source]);

  const visibleTeams = useMemo(() => {
    const q = query.trim().toLowerCase();
    return teams.filter((team) => {
      const collegeOk = sameCollegeOnly && user?.clg ? team.college === user.clg : true;
      if (!collegeOk) return false;

      if (!q) return true;

      return (
        team.name.toLowerCase().includes(q) ||
        team.hackathon.title.toLowerCase().includes(q) ||
        team.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [query, sameCollegeOnly, teams, user?.clg]);

  useEffect(() => {
    onDiscover(1, true).catch(() => undefined);
  }, [onDiscover]);

  const getEventImage = (team: Team) => {
    if (team.hackathon?.url) {
      return `https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(team.hackathon.url)}`;
    }
    return 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop';
  };

  const topTeams = visibleTeams.slice(0, 5);

  const filteredStats = {
    total: visibleTeams.length,
    open: visibleTeams.filter((t) => t.openForRequests).length,
    page,
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 120 }}>
        <View className="flex-row items-center justify-between">
          <Text className={`text-xs uppercase tracking-[2px] font-bold ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
            Collaboration
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Resources')}>
            <Text className="text-blue-600 font-bold">Resource Hub</Text>
          </TouchableOpacity>
        </View>

          <Text className={`text-xs uppercase tracking-[2px] font-bold ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
          Team Discovery
        </Text>
        <Text className={`mt-2 text-4xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          Teams Hub
        </Text>
        <Text className={`mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Discover builder squads, request to join, and ship faster together.
        </Text>

        <Animated.View entering={FadeInDown.duration(300)} className={`mt-6 rounded-[28px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}>
          <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Hackathon Source</Text>
          <TextInput
            value={source}
            onChangeText={setSource}
            className={`mt-2 rounded-2xl px-4 h-12 ${isDarkMode ? 'bg-[#0d1323] text-white' : 'bg-[#f1f5f9] text-slate-900'}`}
          />

          <Text className={`mt-4 font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Hackathon ID</Text>
          <TextInput
            value={hackathonId}
            onChangeText={setHackathonId}
            className={`mt-2 rounded-2xl px-4 h-12 ${isDarkMode ? 'bg-[#0d1323] text-white' : 'bg-[#f1f5f9] text-slate-900'}`}
          />

          <TouchableOpacity
            onPress={() => {
              onDiscover();
            }}
            className="mt-4 bg-blue-600 rounded-2xl h-12 items-center justify-center"
          >
            <Text className="text-white font-bold">{loading ? 'Loading...' : 'Discover Teams'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSameCollegeOnly((v) => !v)}
            className={`mt-3 self-start rounded-full px-4 py-2 ${sameCollegeOnly ? 'bg-blue-600' : isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}
          >
            <Text className={`text-xs font-bold uppercase ${sameCollegeOnly ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {sameCollegeOnly ? 'Same College: ON' : 'Same College: OFF'}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <View className="mt-4 flex-row gap-3">
          <TouchableOpacity
            onPress={() => navigation.navigate('CreateTeammateRequest', { hackathonId })}
            className="flex-1 bg-emerald-600 rounded-2xl h-12 items-center justify-center"
          >
            <Text className="text-white font-bold">Create Team</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Resources')}
            className={`flex-1 rounded-2xl h-12 items-center justify-center ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
          >
            <Text className="text-blue-600 font-bold">Resources</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-4 flex-row gap-3">
          <View className={`flex-1 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
            <Text className={`text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Total</Text>
            <Text className={`mt-1 text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{String(filteredStats.total)}</Text>
          </View>
          <View className={`flex-1 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
            <Text className={`text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Open</Text>
            <Text className={`mt-1 text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{String(filteredStats.open)}</Text>
          </View>
          <View className={`flex-1 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
            <Text className={`text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Page</Text>
            <Text className={`mt-1 text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{String(filteredStats.page)}</Text>
          </View>
        </View>

        {topTeams.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4" contentContainerStyle={{ gap: 10 }}>
            {topTeams.map((team) => (
              <TouchableOpacity
                key={`top-${team._id}`}
                onPress={() => navigation.navigate('TeamDetail', { teamId: team._id })}
                className={`w-64 rounded-2xl overflow-hidden ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
              >
                <Image source={{ uri: getEventImage(team) }} className="w-full h-24" resizeMode="cover" />
                <View className="p-3">
                  <Text className={`font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`} numberOfLines={1}>{team.name}</Text>
                  <Text className={`text-xs mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`} numberOfLines={1}>{team.hackathon.title}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search teams, tags, hackathon"
          placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
          className={`mt-4 rounded-2xl h-12 px-4 ${isDarkMode ? 'bg-[#16213a] text-white' : 'bg-white text-slate-900'}`}
        />

        <View className="mt-8">
          {loading && (
            <View className="py-12 items-center justify-center">
              <ActivityIndicator size="large" color="#3b82f6" />
            </View>
          )}

          {visibleTeams.map((team, index) => (
            <Animated.View key={team._id} entering={FadeInDown.delay(120 + index * 70).duration(260)}>
              <TouchableOpacity
                onPress={() => navigation.navigate('TeamDetail', { teamId: team._id })}
                className={`mb-4 rounded-[26px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}
              >
                <Image source={{ uri: getEventImage(team) }} className="w-full h-32 rounded-2xl mb-4" resizeMode="cover" />
                <View className="flex-row items-center justify-between">
                  <Text className={`text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {team.name}
                  </Text>
                  <View className={`rounded-full px-3 py-1 ${team.openForRequests ? 'bg-emerald-600/20' : isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
                    <Text className={`text-xs font-bold ${team.openForRequests ? 'text-emerald-500' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {team.openForRequests ? 'Open' : 'Closed'}
                    </Text>
                  </View>
                </View>
                <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {team.hackathon.title}
                </Text>
                <Text className={`mt-3 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {team.members.length}/{team.maxMembers} members
                </Text>

                {team.tags.length > 0 && (
                  <View className="mt-3 flex-row flex-wrap gap-2">
                    {team.tags.slice(0, 4).map((tag) => (
                      <View key={tag} className={`rounded-full px-3 py-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
                        <Text className={`text-xs font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </TouchableOpacity>
            </Animated.View>
          ))}

          {!loading && visibleTeams.length === 0 && (
            <Text className={`text-center mt-8 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Discover teams to start collaborating.
            </Text>
          )}

          {hasNext && (
            <TouchableOpacity
              onPress={() => onDiscover(page + 1, false)}
              disabled={loadingMore}
              className={`mt-3 rounded-2xl h-12 items-center justify-center ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
            >
              <Text className="text-blue-600 font-bold">{loadingMore ? 'Loading more...' : 'Load more teams'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CollegeHubScreen;
