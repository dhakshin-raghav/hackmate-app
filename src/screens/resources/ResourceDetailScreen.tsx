import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { resourcesApi } from '../../services/resourcesApi';
import { Resource } from '../../types/api';
import { useToastStore } from '../../stores/toastStore';

interface ResourceDetailScreenProps {
  route: {
    params: {
      resourceId: string;
    };
  };
  navigation: any;
}

const ResourceDetailScreen: React.FC<ResourceDetailScreenProps> = ({ route, navigation }) => {
  const { resourceId } = route.params;
  const { isDarkMode } = useThemeStore();
  const { push } = useToastStore();
  const [resource, setResource] = useState<Resource | null>(null);
  const [comment, setComment] = useState('');

  const load = useCallback(async () => {
    const data = await resourcesApi.detail(resourceId);
    setResource(data);
  }, [resourceId]);

  useEffect(() => {
    load().catch(() => undefined);
  }, [load]);

  const onLike = async () => {
    try {
      await resourcesApi.toggleLike(resourceId);
      await load();
    } catch (error) {
      push({ type: 'error', title: 'Could not update like', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  const onComment = async () => {
    if (!comment.trim()) return;
    try {
      await resourcesApi.addComment(resourceId, comment.trim());
      setComment('');
      await load();
      push({ type: 'success', title: 'Comment posted', description: 'Your feedback has been added.' });
    } catch (error) {
      push({ type: 'error', title: 'Could not add comment', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  if (!resource) {
    return (
      <SafeAreaView className={`flex-1 items-center justify-center ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`}>
        <Text className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Loading resource...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <View className="px-6 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold">Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onLike}>
          <Text className="text-blue-600 font-bold">Like ({resource.likes.length})</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}>
        <View className={`rounded-3xl p-5 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
          <Text className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {resource.title}
          </Text>
          <Text className={`mt-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            {resource.description}
          </Text>
          <Text className={`mt-3 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{resource.url}</Text>
          <Text className={`mt-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Tags: {resource.tags.join(', ')}
          </Text>
        </View>

        <View className={`mt-5 rounded-3xl p-5 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
          <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
            Comments ({resource.comments.length})
          </Text>

          {resource.comments.map((item) => (
            <View key={item._id} className="mt-3">
              <Text className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>{item.text}</Text>
              <Text className={`text-xs mt-1 ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                {new Date(item.createdAt).toLocaleString()}
              </Text>
            </View>
          ))}

          <TextInput
            value={comment}
            onChangeText={setComment}
            placeholder="Add a comment"
            placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
            className={`mt-4 rounded-xl h-11 px-3 ${isDarkMode ? 'bg-[#0d1323] text-white' : 'bg-[#f1f5f9] text-slate-900'}`}
          />
          <TouchableOpacity onPress={onComment} className="mt-3 bg-blue-600 rounded-xl h-11 items-center justify-center">
            <Text className="text-white font-bold">Post Comment</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ResourceDetailScreen;
