import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useThemeStore } from '../../stores/themeStore';
import { hackathonsApi } from '../../services/hackathonsApi';
import { useAuthStore } from '../../stores/authStore';
import { Bookmark, HackathonCard } from '../../types/api';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type DpTheme =
  | 'Beginner Friendly'
  | 'Machine Learning/AI'
  | 'Social Good'
  | 'Open Ended'
  | 'Education'
  | 'Web'
  | 'Design'
  | 'Blockchain'
  | 'Health'
  | 'Productivity'
  | 'Gaming'
  | 'Fintech'
  | 'Mobile'
  | 'DevOps'
  | 'Cybersecurity';

const THEME_OPTIONS: DpTheme[] = [
  'Beginner Friendly',
  'Machine Learning/AI',
  'Social Good',
  'Open Ended',
  'Education',
  'Web',
  'Design',
  'Blockchain',
  'Health',
  'Productivity',
  'Gaming',
  'Fintech',
  'Mobile',
  'DevOps',
  'Cybersecurity',
];

const FILTER_PRESETS = [
  {
    id: 'starter',
    name: 'Starter Friendly',
    dpStatus: ['open', 'upcoming'],
    challengeTypes: ['online'],
    dpLengths: ['days', 'weeks'],
    dpThemes: ['Beginner Friendly', 'Education', 'Web'] as DpTheme[],
  },
  {
    id: 'ai',
    name: 'AI Builder',
    dpStatus: ['open', 'upcoming'],
    challengeTypes: ['online', 'in-person'],
    dpLengths: ['weeks', 'months'],
    dpThemes: ['Machine Learning/AI', 'Social Good', 'Productivity'] as DpTheme[],
  },
  {
    id: 'full',
    name: 'All Access',
    dpStatus: ['open', 'upcoming', 'ended'],
    challengeTypes: ['online', 'in-person'],
    dpLengths: ['days', 'weeks', 'months'],
    dpThemes: ['Design', 'Web', 'Blockchain', 'Mobile'] as DpTheme[],
  },
];

const HackathonsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { isDarkMode } = useThemeStore();
  const { isAuthenticated } = useAuthStore();

  const [searchText, setSearchText] = useState('');
  const [items, setItems] = useState<HackathonCard[]>([]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [oppstatus, setOppstatus] = useState<'open' | 'all'>('open');
  const [sortBy, setSortBy] = useState('');
  const [orderBy, setOrderBy] = useState('');
  const [organization, setOrganization] = useState('Amazon');

  const [challengeTypes, setChallengeTypes] = useState<string[]>(['online', 'in-person']);
  const [dpLengths, setDpLengths] = useState<string[]>(['days', 'weeks', 'months']);
  const [dpStatus, setDpStatus] = useState<string[]>(['upcoming', 'open']);
  const [dpThemes, setDpThemes] = useState<DpTheme[]>([
    'Beginner Friendly',
    'Machine Learning/AI',
    'Social Good',
    'Web',
  ]);

  const bookmarkSet = useMemo(() => {
    return new Set(bookmarks.map((b) => `${b.source}:${b.sourceId}`));
  }, [bookmarks]);

  const filteredUiItems = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return items;

    return items.filter((i) => {
      return (
        i.title.toLowerCase().includes(q) ||
        (i.organization || '').toLowerCase().includes(q) ||
        i.themes.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, searchText]);

  const nextHackathons = useMemo(() => {
    return filteredUiItems
      .filter((item) => {
        const status = (item.status || '').toLowerCase();
        return status.includes('upcoming') || status.includes('open') || !status;
      })
      .slice(0, 6);
  }, [filteredUiItems]);

  const buildParams = useCallback(
    (targetPage: number) => ({
      page: targetPage,
      timeoutMs: 12000,
      unstopPerPage: 18,
      devpostPerPage: 9,
      oppstatus: oppstatus === 'all' ? '' : oppstatus,
      sortBy,
      orderBy,
      filter_condition: '',
      undefined: true,
      'dp_challenge_type[]': challengeTypes,
      'dp_length[]': dpLengths,
      'dp_open_to[]': ['public'],
      dp_organization: organization,
      'dp_status[]': dpStatus,
      'dp_themes[]': dpThemes,
    }),
    [challengeTypes, dpLengths, dpStatus, dpThemes, oppstatus, orderBy, organization, sortBy]
  );

  const loadPage = useCallback(
    async (targetPage: number, reset: boolean) => {
      if (reset) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      try {
        const [feed, saved] = await Promise.all([
          hackathonsApi.list(buildParams(targetPage)),
          isAuthenticated ? hackathonsApi.bookmarks() : Promise.resolve({ items: [] }),
        ]);

        setBookmarks(saved.items);
        setPage(targetPage);

        setItems((prev) => {
          if (reset) return feed.items;

          const merged = [...prev, ...feed.items];
          const uniqueMap = new Map<string, HackathonCard>();
          merged.forEach((item) => uniqueMap.set(item.id, item));
          return Array.from(uniqueMap.values());
        });

        const pageSize = 27;
        setHasMore(feed.items.length >= Math.floor(pageSize * 0.5));
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [buildParams, isAuthenticated]
  );

  useEffect(() => {
    loadPage(1, true).catch(() => undefined);
  }, [loadPage]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await loadPage(1, true);
    } finally {
      setRefreshing(false);
    }
  };

  const onApplyFilters = async () => {
    await loadPage(1, true);
    setShowFilters(false);
  };

  const onLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    await loadPage(page + 1, false);
  };

  const toggleBookmark = async (item: HackathonCard) => {
    if (!isAuthenticated) return;

    const key = `${item.source}:${String(item.sourceId)}`;
    const exists = bookmarkSet.has(key);

    const payload = {
      source: item.source,
      sourceId: String(item.sourceId),
      title: item.title,
      url: item.url || '',
      thumbnailUrl: item.thumbnailUrl || '',
      organization: item.organization || '',
    };

    const updated = exists
      ? await hackathonsApi.removeBookmark({ source: item.source, sourceId: String(item.sourceId) })
      : await hackathonsApi.addBookmark(payload);

    setBookmarks(updated.items);
  };

  const toggleArrayValue = (
    current: string[],
    value: string,
    setValue: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setValue((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const toggleThemeValue = (value: DpTheme) => {
    setDpThemes((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const applyPreset = (presetId: string) => {
    const preset = FILTER_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;

    setDpStatus(preset.dpStatus);
    setChallengeTypes(preset.challengeTypes);
    setDpLengths(preset.dpLengths);
    setDpThemes(preset.dpThemes);
  };

  const resetFilters = () => {
    setOppstatus('open');
    setSortBy('');
    setOrderBy('');
    setOrganization('Amazon');
    setChallengeTypes(['online', 'in-person']);
    setDpLengths(['days', 'weeks', 'months']);
    setDpStatus(['upcoming', 'open']);
    setDpThemes(['Beginner Friendly', 'Machine Learning/AI', 'Social Good', 'Web']);
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f3f7ff]'}`} edges={['top']}>
      <View className="px-6 pt-4 pb-3 flex-row items-center justify-between">
        <View>
          <Text className={`text-xs font-bold uppercase tracking-[2px] ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
            Explore
          </Text>
          <Text className={`mt-1 text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Hackathons
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => setShowFilters((v) => !v)}
          className={`rounded-full px-4 py-2 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
        >
          <Text className="text-blue-600 font-bold">{showFilters ? 'Close' : 'Filters'}</Text>
        </TouchableOpacity>
      </View>

      <Modal
        animationType="slide"
        transparent
        visible={showFilters}
        onRequestClose={() => setShowFilters(false)}
      >
        <View className="flex-1 justify-end">
          <Pressable className="flex-1 bg-black/45" onPress={() => setShowFilters(false)} />
          <View className={`rounded-t-[32px] px-6 pt-5 pb-7 max-h-[78%] ${isDarkMode ? 'bg-[#111b30]' : 'bg-white'}`}>
            <View className="flex-row items-center justify-between">
              <Text className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Filter Hackathons</Text>
              <TouchableOpacity onPress={resetFilters}>
                <Text className="text-blue-600 font-bold">Reset</Text>
              </TouchableOpacity>
            </View>

            <Text className={`mt-4 text-xs uppercase font-bold tracking-[1.5px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Presets
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-2" contentContainerStyle={{ gap: 8 }}>
              {FILTER_PRESETS.map((preset) => (
                <TouchableOpacity
                  key={preset.id}
                  onPress={() => applyPreset(preset.id)}
                  className={`rounded-full px-4 py-2 ${isDarkMode ? 'bg-[#1a2a45]' : 'bg-slate-100'}`}
                >
                  <Text className={`text-xs font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{preset.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text className={`mt-5 text-xs uppercase font-bold tracking-[1.5px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Status
            </Text>
            <View className="mt-2 flex-row gap-2">
              {['open', 'upcoming', 'ended'].map((status) => (
                <TouchableOpacity
                  key={status}
                  onPress={() => toggleArrayValue(dpStatus, status, setDpStatus)}
                  className={`rounded-full px-4 py-2 ${dpStatus.includes(status) ? 'bg-blue-600' : isDarkMode ? 'bg-[#1a2a45]' : 'bg-slate-100'}`}
                >
                  <Text className={`text-xs font-bold uppercase ${dpStatus.includes(status) ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{status}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text className={`mt-5 text-xs uppercase font-bold tracking-[1.5px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Mode
            </Text>
            <View className="mt-2 flex-row gap-2">
              {['online', 'in-person'].map((mode) => (
                <TouchableOpacity
                  key={mode}
                  onPress={() => toggleArrayValue(challengeTypes, mode, setChallengeTypes)}
                  className={`rounded-full px-4 py-2 ${challengeTypes.includes(mode) ? 'bg-blue-600' : isDarkMode ? 'bg-[#1a2a45]' : 'bg-slate-100'}`}
                >
                  <Text className={`text-xs font-bold uppercase ${challengeTypes.includes(mode) ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{mode}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text className={`mt-5 text-xs uppercase font-bold tracking-[1.5px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Duration
            </Text>
            <View className="mt-2 flex-row gap-2">
              {['days', 'weeks', 'months'].map((duration) => (
                <TouchableOpacity
                  key={duration}
                  onPress={() => toggleArrayValue(dpLengths, duration, setDpLengths)}
                  className={`rounded-full px-4 py-2 ${dpLengths.includes(duration) ? 'bg-blue-600' : isDarkMode ? 'bg-[#1a2a45]' : 'bg-slate-100'}`}
                >
                  <Text className={`text-xs font-bold uppercase ${dpLengths.includes(duration) ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{duration}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text className={`mt-5 text-xs uppercase font-bold tracking-[1.5px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Themes
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-2" contentContainerStyle={{ gap: 8 }}>
              {THEME_OPTIONS.map((theme) => {
                const active = dpThemes.includes(theme);
                return (
                  <TouchableOpacity
                    key={theme}
                    onPress={() => toggleThemeValue(theme)}
                    className={`rounded-full px-4 py-2 ${active ? 'bg-blue-600' : isDarkMode ? 'bg-[#1a2a45]' : 'bg-slate-100'}`}
                  >
                    <Text className={`text-xs font-bold ${active ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{theme}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View className="mt-5 flex-row gap-2">
              <TextInput
                value={organization}
                onChangeText={setOrganization}
                placeholder="Organization (dp_organization)"
                placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
                className={`flex-1 rounded-2xl h-11 px-3 ${isDarkMode ? 'bg-[#1a2a45] text-white' : 'bg-slate-100 text-slate-900'}`}
              />
              <TouchableOpacity onPress={onApplyFilters} className="bg-blue-600 rounded-2xl px-4 items-center justify-center">
                <Text className="text-white font-bold">Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <View className="px-6 pb-2">
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search by title, org or theme"
          placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
          className={`rounded-2xl px-4 h-12 ${isDarkMode ? 'bg-[#16213a] text-white' : 'bg-white text-slate-900'}`}
        />

        <View className="mt-3 flex-row gap-2">
          <TouchableOpacity
            onPress={() => setOppstatus('open')}
            className={`rounded-full px-4 py-2 ${oppstatus === 'open' ? 'bg-blue-600' : isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
          >
            <Text className={`font-bold text-xs uppercase ${oppstatus === 'open' ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Open</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setOppstatus('all')}
            className={`rounded-full px-4 py-2 ${oppstatus === 'all' ? 'bg-blue-600' : isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
          >
            <Text className={`font-bold text-xs uppercase ${oppstatus === 'all' ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Bookmarks')}
            className="rounded-full bg-blue-600 px-4 py-2"
          >
            <Text className="text-white font-bold text-xs uppercase">Bookmarks ({bookmarks.length})</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 110, paddingTop: 12 }}
      >
        <Text className={`text-lg font-black mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          Next Hackathons
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 12 }}>
          {nextHackathons.map((item) => (
            <TouchableOpacity
              key={`next-${item.id}`}
              onPress={() => navigation.navigate('HackathonDetail', { hackathonId: item.id })}
              className={`w-72 rounded-[24px] border p-4 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}
            >
              {item.thumbnailUrl ? (
                <Image source={{ uri: item.thumbnailUrl }} resizeMode="cover" className="w-full h-28 rounded-xl mb-3" />
              ) : null}
              <Text className={`text-xs uppercase font-bold tracking-[1.5px] ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
                {item.source}
              </Text>
              <Text className={`mt-2 text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`} numberOfLines={2}>
                {item.title}
              </Text>
              <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`} numberOfLines={1}>
                {item.organization || 'Unknown organization'}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text className={`text-lg font-black mt-4 mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          All Results ({filteredUiItems.length})
        </Text>

        {loading && page === 1 ? (
          <View className="py-16 items-center justify-center">
            <ActivityIndicator size="large" color="#3b82f6" />
          </View>
        ) : (
          filteredUiItems.map((item, index) => {
            const key = `${item.source}:${String(item.sourceId)}`;
            const saved = bookmarkSet.has(key);
            return (
              <Animated.View key={item.id} entering={FadeInDown.delay(70 + index * 45).duration(240)}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('HackathonDetail', { hackathonId: item.id })}
                  className={`mb-4 rounded-[26px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}
                >
                  {item.thumbnailUrl ? (
                    <Image source={{ uri: item.thumbnailUrl }} resizeMode="cover" className="w-full h-36 rounded-2xl mb-4" />
                  ) : null}
                  <View className="flex-row items-center justify-between">
                    <Text className={`text-[11px] uppercase tracking-[1.5px] font-bold ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
                      {item.source}
                    </Text>
                    <TouchableOpacity onPress={() => toggleBookmark(item)}>
                      <Text className={`font-bold text-xs uppercase ${saved ? 'text-pink-500' : 'text-blue-600'}`}>
                        {saved ? 'Saved' : 'Save'}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <Text className={`mt-2 text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {item.title}
                  </Text>
                  <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {(item.organization || 'Organizer not listed') + ' · ' + (item.deadlineText || 'Deadline TBA')}
                  </Text>

                  <View className="mt-4 flex-row items-center justify-between">
                    <Text className={`${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {item.prizeAmount || 'Prize details on source'}
                    </Text>
                    <View className={`rounded-full px-3 py-1.5 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
                      <Text className={`text-xs font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                        {item.mode || item.location || 'Online'}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            );
          })
        )}

        {!loading && filteredUiItems.length === 0 && (
          <Text className={`text-center mt-10 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            No hackathons found.
          </Text>
        )}

        {hasMore && (
          <TouchableOpacity
            onPress={onLoadMore}
            disabled={loadingMore}
            className={`mt-3 rounded-2xl h-12 items-center justify-center ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}
          >
            <Text className="text-blue-600 font-bold">{loadingMore ? 'Loading more...' : 'Load more'}</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HackathonsScreen;
