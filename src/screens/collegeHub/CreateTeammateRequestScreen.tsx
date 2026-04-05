import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { teamsApi } from '../../services/teamsApi';
import { useToastStore } from '../../stores/toastStore';

interface CreateTeammateRequestScreenProps {
  navigation: any;
  route?: {
    params?: {
      hackathonId?: string;
      source?: 'unstop' | 'devpost' | 'other';
      hackathonTitle?: string;
      hackathonUrl?: string;
      deadlineText?: string;
      thumbnailUrl?: string;
    };
  };
}

const CreateTeammateRequestScreen: React.FC<CreateTeammateRequestScreenProps> = ({ navigation, route }) => {
  const { isDarkMode } = useThemeStore();
  const { push } = useToastStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [source, setSource] = useState(route?.params?.source || 'unstop');
  const [hackathonId, setHackathonId] = useState(route?.params?.hackathonId || '1670787');
  const [hackathonTitle, setHackathonTitle] = useState(route?.params?.hackathonTitle || 'InOut Hacks 2026');
  const [hackathonUrl, setHackathonUrl] = useState(route?.params?.hackathonUrl || '');
  const [deadlineText, setDeadlineText] = useState(route?.params?.deadlineText || '');
  const [thumbnailUrl] = useState(route?.params?.thumbnailUrl || '');
  const [tags, setTags] = useState('nodejs,ai');

  const onCreate = async () => {
    if (!name || !hackathonId || !hackathonTitle || !source) {
      push({ type: 'error', title: 'Missing details', description: 'Please fill required fields.' });
      return;
    }

    try {
      const team = await teamsApi.create({
        name,
        description,
        requirements,
        maxMembers: 4,
        tags: tags
          .split(',')
          .map((v) => v.trim())
          .filter(Boolean),
        openForRequests: true,
        hackathon: {
          source: source as 'unstop' | 'devpost' | 'other',
          hackathonId,
          title: hackathonTitle,
          url: hackathonUrl || undefined,
          deadlineText: deadlineText || undefined,
        },
      });

      push({ type: 'success', title: 'Team created', description: 'Your team is now live for join requests.' });
      navigation.replace('TeamDetail', { teamId: team._id });
    } catch (error) {
      push({ type: 'error', title: 'Could not create team', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 80 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold">Back</Text>
        </TouchableOpacity>

        <Text className={`mt-4 text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          Create Team
        </Text>

        {thumbnailUrl ? (
          <View className={`mt-4 rounded-2xl overflow-hidden ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
            <Image
              source={{ uri: thumbnailUrl }}
              resizeMode="cover"
              className="w-full h-40"
            />
          </View>
        ) : null}

        <FormInput label="Team Name*" value={name} onChangeText={setName} isDarkMode={isDarkMode} />
        <FormInput label="Description" value={description} onChangeText={setDescription} isDarkMode={isDarkMode} multiline />
        <FormInput label="Requirements" value={requirements} onChangeText={setRequirements} isDarkMode={isDarkMode} multiline />
        <FormInput
          label="Source*"
          value={source}
          onChangeText={(value) => setSource(value as 'unstop' | 'devpost' | 'other')}
          isDarkMode={isDarkMode}
        />
        <FormInput label="Hackathon ID*" value={hackathonId} onChangeText={setHackathonId} isDarkMode={isDarkMode} />
        <FormInput label="Hackathon Title*" value={hackathonTitle} onChangeText={setHackathonTitle} isDarkMode={isDarkMode} />
        <FormInput label="Hackathon URL" value={hackathonUrl} onChangeText={setHackathonUrl} isDarkMode={isDarkMode} />
        <FormInput label="Deadline Text" value={deadlineText} onChangeText={setDeadlineText} isDarkMode={isDarkMode} />
        <FormInput label="Tags (comma separated)" value={tags} onChangeText={setTags} isDarkMode={isDarkMode} />

        <TouchableOpacity onPress={onCreate} className="mt-4 bg-blue-600 rounded-xl h-12 items-center justify-center">
          <Text className="text-white font-bold">Create Team</Text>
        </TouchableOpacity>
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
  onChangeText: (value: string) => void;
  isDarkMode: boolean;
  multiline?: boolean;
}) => {
  return (
    <View className="mt-4">
      <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        className={`mt-2 rounded-xl px-3 ${multiline ? 'h-24 py-3' : 'h-11'} ${
          isDarkMode ? 'bg-[#16213a] text-white' : 'bg-white text-slate-900'
        }`}
      />
    </View>
  );
};

export default CreateTeammateRequestScreen;
