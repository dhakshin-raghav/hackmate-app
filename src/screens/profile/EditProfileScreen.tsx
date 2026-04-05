import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { useToastStore } from '../../stores/toastStore';

interface EditProfileScreenProps {
  navigation: any;
}

const EditProfileScreen: React.FC<EditProfileScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const { user, updateProfile, isLoading } = useAuthStore();
  const { push } = useToastStore();

  const [name, setName] = useState(user?.name || '');
  const [username, setUsername] = useState(user?.username || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [clg, setClg] = useState(user?.clg || '');
  const [year, setYear] = useState(user?.year ? String(user.year) : '');
  const [bio, setBio] = useState(user?.bio || '');
  const [skills, setSkills] = useState((user?.skills || []).join(', '));
  const [github, setGithub] = useState(user?.socialLinks?.github || '');
  const [linkedin, setLinkedin] = useState(user?.socialLinks?.linkedin || '');

  const onSave = async () => {
    try {
      await updateProfile({
        name,
        username,
        phone,
        clg,
        year: year ? Number(year) : undefined,
        bio,
        skills: skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        socialLinks: {
          github,
          linkedin,
        },
      });
      push({ type: 'success', title: 'Profile updated', description: 'Your changes were saved successfully.' });
      navigation.goBack();
    } catch (error) {
      push({ type: 'error', title: 'Could not save profile', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 120 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold">Back</Text>
        </TouchableOpacity>

        <Text className={`mt-4 text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          Edit Profile
        </Text>

        <FormInput label="Name" value={name} onChangeText={setName} isDarkMode={isDarkMode} />
        <FormInput label="Username" value={username} onChangeText={setUsername} isDarkMode={isDarkMode} />
        <FormInput label="Phone" value={phone} onChangeText={setPhone} isDarkMode={isDarkMode} />
        <FormInput label="College" value={clg} onChangeText={setClg} isDarkMode={isDarkMode} />
        <FormInput label="Year" value={year} onChangeText={setYear} isDarkMode={isDarkMode} />
        <FormInput label="Bio" value={bio} onChangeText={setBio} isDarkMode={isDarkMode} multiline />
        <FormInput label="Skills (comma separated)" value={skills} onChangeText={setSkills} isDarkMode={isDarkMode} />
        <FormInput label="GitHub URL" value={github} onChangeText={setGithub} isDarkMode={isDarkMode} />
        <FormInput label="LinkedIn URL" value={linkedin} onChangeText={setLinkedin} isDarkMode={isDarkMode} />

        <TouchableOpacity onPress={onSave} className="mt-6 bg-blue-600 rounded-xl h-12 items-center justify-center">
          <Text className="text-white font-bold">{isLoading ? 'Saving...' : 'Save Changes'}</Text>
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
  onChangeText: (v: string) => void;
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
        className={`mt-2 rounded-xl px-3 ${multiline ? 'h-24 py-2' : 'h-11'} ${
          isDarkMode ? 'bg-[#16213a] text-white' : 'bg-white text-slate-900'
        }`}
      />
    </View>
  );
};

export default EditProfileScreen;
