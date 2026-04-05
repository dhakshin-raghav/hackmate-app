import React, { useCallback, useEffect, useState } from 'react';
import {
  Image,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { resourcesApi } from '../../services/resourcesApi';
import { Resource } from '../../types/api';
import { useToastStore } from '../../stores/toastStore';

interface ResourcesScreenProps {
  navigation: any;
}

const ResourcesScreen: React.FC<ResourcesScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const { push } = useToastStore();
  const [refreshing, setRefreshing] = useState(false);
  const [items, setItems] = useState<Resource[]>([]);
  const [search, setSearch] = useState('');

  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [tags, setTags] = useState('');

  const load = useCallback(async () => {
    const res = await resourcesApi.list({ page: 1, limit: 20, search: search || undefined });
    setItems(res.items);
  }, [search]);

  useEffect(() => {
    load().catch(() => undefined);
  }, [load]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await load();
    } finally {
      setRefreshing(false);
    }
  };

  const onCreate = async () => {
    if (!title || !description || !url) {
      push({ type: 'error', title: 'Missing details', description: 'Title, description and URL are required.' });
      return;
    }

    try {
      await resourcesApi.create({
        title,
        description,
        url,
        tags: tags
          .split(',')
          .map((v) => v.trim())
          .filter(Boolean),
      });

      setShowCreate(false);
      setTitle('');
      setDescription('');
      setUrl('');
      setTags('');
      await load();
      push({ type: 'success', title: 'Resource published', description: 'Your resource is now visible to community.' });
    } catch (error) {
      push({ type: 'error', title: 'Could not create resource', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  const extractDomain = (input: string) => {
    const clean = input.trim().replace(/^https?:\/\//i, '');
    return clean.split('/')[0] || clean;
  };

  const getResourceImage = (resource: Resource) => {
    try {
      const hostname = extractDomain(resource.url);
      return `https://logo.clearbit.com/${hostname}`;
    } catch {
      return 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&auto=format&fit=crop';
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <View className="px-6 pt-4 pb-3 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold">Back</Text>
        </TouchableOpacity>
        <Text className={`text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Resource Hub</Text>
        <TouchableOpacity onPress={() => setShowCreate((v) => !v)}>
          <Text className="text-blue-600 font-bold">{showCreate ? 'Close' : 'Publish'}</Text>
        </TouchableOpacity>
      </View>

      <Animated.View entering={FadeInDown.duration(280)} className="px-6">
        <Text className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Curated docs, templates, and walkthroughs from your community.
        </Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search resources"
          placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
          className={`mt-3 rounded-2xl h-12 px-4 ${isDarkMode ? 'bg-[#16213a] text-white' : 'bg-white text-slate-900'}`}
        />
      </Animated.View>

      {showCreate && (
        <Animated.View entering={FadeInDown.duration(250)} className={`mx-6 mt-4 rounded-[26px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}>
          <Text className={`text-lg font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Publish New Resource</Text>
          <FormInput label="Title" value={title} onChangeText={setTitle} isDarkMode={isDarkMode} />
          <FormInput label="Description" value={description} onChangeText={setDescription} isDarkMode={isDarkMode} multiline />
          <FormInput label="URL" value={url} onChangeText={setUrl} isDarkMode={isDarkMode} />
          <FormInput label="Tags (comma separated)" value={tags} onChangeText={setTags} isDarkMode={isDarkMode} />

          <TouchableOpacity onPress={onCreate} className="mt-4 bg-blue-600 rounded-2xl h-12 items-center justify-center">
            <Text className="text-white font-bold">Publish Resource</Text>
          </TouchableOpacity>
        </Animated.View>
      )}

      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 12, paddingBottom: 80 }}
      >
        {items.map((resource, index) => (
          <Animated.View key={resource._id} entering={FadeInDown.delay(100 + index * 60).duration(260)}>
            <TouchableOpacity
              onPress={() => navigation.navigate('ResourceDetail', { resourceId: resource._id })}
              className={`mb-4 rounded-[26px] border p-5 ${isDarkMode ? 'bg-[#16213a] border-[#25324f]' : 'bg-white border-slate-200'}`}
            >
              <View className={`rounded-2xl overflow-hidden ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
                <Image source={{ uri: getResourceImage(resource) }} className="w-full h-36" resizeMode="cover" />
              </View>
              <Text className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {resource.title}
              </Text>
              <Text className={`mt-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`} numberOfLines={2}>
                {resource.description}
              </Text>
              <View className="mt-3 flex-row flex-wrap gap-2">
                {resource.tags.slice(0, 4).map((tag) => (
                  <View key={tag} className={`rounded-full px-3 py-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-slate-100'}`}>
                    <Text className={`text-xs font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{tag}</Text>
                  </View>
                ))}
              </View>
              <View className="mt-4 flex-row items-center justify-between">
                <Text className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {resource.likes.length} likes · {resource.comments.length} comments
                </Text>
                <Text className="text-blue-600 font-bold text-xs uppercase">Open</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const FormInput = ({
  label,
  value,
  onChangeText,
  isDarkMode,
  multiline = false,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  isDarkMode: boolean;
  multiline?: boolean;
}) => {
  return (
    <View className="mt-2">
      <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        className={`mt-1 rounded-xl px-3 ${multiline ? 'h-20 py-2' : 'h-10'} ${
          isDarkMode ? 'bg-[#0d1323] text-white' : 'bg-[#f1f5f9] text-slate-900'
        }`}
      />
    </View>
  );
};

export default ResourcesScreen;
