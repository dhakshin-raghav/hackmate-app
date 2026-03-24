import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Camera,
  Github,
  Linkedin,
  Globe,
  X,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

interface EditProfileScreenProps {
  navigation: any;
}

const SKILL_OPTIONS = [
  'React', 'React Native', 'Node.js', 'Python', 'TypeScript', 'JavaScript',
  'Java', 'C++', 'Go', 'Rust', 'Flutter', 'Swift', 'Kotlin',
  'Machine Learning', 'AI', 'Data Science', 'TensorFlow', 'PyTorch',
  'UI/UX Design', 'Figma', 'Adobe XD',
  'Blockchain', 'Web3', 'Solidity',
  'DevOps', 'AWS', 'Docker', 'Kubernetes',
];

const EditProfileScreen: React.FC<EditProfileScreenProps> = ({ navigation }) => {
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();

  const [firstName, setFirstName] = React.useState(user?.name?.split(' ')[0] || '');
  const [lastName, setLastName] = React.useState(user?.name?.split(' ')[1] || '');
  const [bio, setBio] = React.useState(user?.bio || '');
  const [major, setMajor] = React.useState(user?.major || '');
  const [graduationYear, setGraduationYear] = React.useState(
    user?.graduationYear?.toString() || ''
  );
  const [skills, setSkills] = React.useState<string[]>(user?.skills || []);
  const [githubUrl, setGithubUrl] = React.useState(user?.githubUrl || '');
  const [linkedinUrl, setLinkedinUrl] = React.useState(user?.linkedinUrl || '');
  const [portfolioUrl, setPortfolioUrl] = React.useState('');
  const [showSkillPicker, setShowSkillPicker] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSkillToggle = (skill: string) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSave = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.goBack();
    }, 1500);
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-slate-800">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold text-base">Cancel</Text>
        </TouchableOpacity>
        <Text
          className={`text-lg font-bold ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          Edit Profile
        </Text>
        <View style={{ width: 60 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          {/* Profile Picture */}
          <Animated.View entering={FadeInDown} className="items-center py-8">
            <View className="relative">
              <View className="w-28 h-28 bg-blue-600 rounded-full items-center justify-center">
                <Text className="text-white font-black text-4xl">
                  {user?.name?.[0] || 'U'}
                </Text>
              </View>
              <TouchableOpacity
                className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full items-center justify-center border-4 border-slate-950"
              >
                <Camera size={18} color="white" />
              </TouchableOpacity>
            </View>
          </Animated.View>

          <View className="px-6">
            {/* Name */}
            <Animated.View entering={FadeInDown.delay(100)} className="mb-6">
              <Text
                className={`text-sm font-bold mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Name
              </Text>
              <View className="flex-row gap-3">
                <View className="flex-1">
                  <Input placeholder="First Name" value={firstName} onChangeText={setFirstName} />
                </View>
                <View className="flex-1">
                  <Input placeholder="Last Name" value={lastName} onChangeText={setLastName} />
                </View>
              </View>
            </Animated.View>

            {/* Bio */}
            <Animated.View entering={FadeInDown.delay(150)} className="mb-6">
              <Text
                className={`text-sm font-bold mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Bio
              </Text>
              <View
                className={`p-4 rounded-2xl border ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800'
                    : 'bg-white border-slate-200'
                }`}
              >
                <Input
                  placeholder="Tell others about yourself..."
                  value={bio}
                  onChangeText={setBio}
                  multiline
                  numberOfLines={4}
                />
              </View>
              <Text
                className={`text-xs mt-1 ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {bio.length}/500 characters
              </Text>
            </Animated.View>

            {/* Major */}
            <Animated.View entering={FadeInDown.delay(200)} className="mb-6">
              <Text
                className={`text-sm font-bold mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Major
              </Text>
              <Input placeholder="e.g., Computer Science" value={major} onChangeText={setMajor} />
            </Animated.View>

            {/* Graduation Year */}
            <Animated.View entering={FadeInDown.delay(250)} className="mb-6">
              <Text
                className={`text-sm font-bold mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Graduation Year
              </Text>
              <Input
                placeholder="e.g., 2026"
                value={graduationYear}
                onChangeText={setGraduationYear}
                keyboardType="number-pad"
              />
            </Animated.View>

            {/* Skills */}
            <Animated.View entering={FadeInDown.delay(300)} className="mb-6">
              <Text
                className={`text-sm font-bold mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Skills
              </Text>
              <View className="flex-row flex-wrap gap-2 mb-2">
                {skills.map((skill) => (
                  <TouchableOpacity
                    key={skill}
                    onPress={() => handleSkillToggle(skill)}
                    className="flex-row items-center bg-blue-600 px-3 py-2 rounded-full"
                  >
                    <Text className="text-white font-bold text-sm mr-1">
                      {skill}
                    </Text>
                    <X size={14} color="white" />
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity
                onPress={() => setShowSkillPicker(true)}
                className={`flex-row items-center justify-center p-4 rounded-2xl border border-dashed ${
                  isDarkMode ? 'border-slate-700' : 'border-slate-300'
                }`}
              >
                <Text className="text-blue-600 font-bold">+ Add Skills</Text>
              </TouchableOpacity>
            </Animated.View>

            {/* Social Links */}
            <Animated.View entering={FadeInDown.delay(350)} className="mb-6">
              <Text
                className={`text-sm font-bold mb-3 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Social Links
              </Text>
              <View className="space-y-3">
                <Input
                  placeholder="GitHub URL"
                  value={githubUrl}
                  onChangeText={setGithubUrl}
                  leftIcon={<Github size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />}
                />
                <Input
                  placeholder="LinkedIn URL"
                  value={linkedinUrl}
                  onChangeText={setLinkedinUrl}
                  leftIcon={<Linkedin size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />}
                />
                <Input
                  placeholder="Portfolio URL"
                  value={portfolioUrl}
                  onChangeText={setPortfolioUrl}
                  leftIcon={<Globe size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />}
                />
              </View>
            </Animated.View>
          </View>
        </ScrollView>

        {/* Bottom Action Bar */}
        <View
          className={`absolute bottom-0 left-0 right-0 px-6 py-4 border-t ${
            isDarkMode
              ? 'bg-slate-950 border-slate-800'
              : 'bg-white border-slate-100'
          }`}
        >
          <Button
            title="Save Changes"
            onPress={handleSave}
            loading={loading}
            disabled={loading}
            variant="primary"
            size="lg"
          />
        </View>
      </KeyboardAvoidingView>

      {/* Skill Picker Modal */}
      {showSkillPicker && (
        <View
          className="absolute inset-0 bg-black/50"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <TouchableOpacity
            className="flex-1"
            onPress={() => setShowSkillPicker(false)}
          />
          <View
            className={`p-6 rounded-t-[32px] max-h-[70%] ${
              isDarkMode ? 'bg-slate-900' : 'bg-white'
            }`}
          >
            <View className="flex-row items-center justify-between mb-4">
              <Text
                className={`text-xl font-bold ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Select Skills
              </Text>
              <TouchableOpacity onPress={() => setShowSkillPicker(false)}>
                <X size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View className="flex-row flex-wrap gap-2 pb-6">
                {SKILL_OPTIONS.map((skill) => {
                  const isSelected = skills.includes(skill);
                  return (
                    <TouchableOpacity
                      key={skill}
                      onPress={() => handleSkillToggle(skill)}
                      className={`px-4 py-2 rounded-full ${
                        isSelected
                          ? 'bg-blue-600'
                          : isDarkMode
                          ? 'bg-slate-800'
                          : 'bg-slate-100'
                      }`}
                    >
                      <Text
                        className={`font-bold text-sm ${
                          isSelected
                            ? 'text-white'
                            : isDarkMode
                            ? 'text-slate-300'
                            : 'text-slate-700'
                        }`}
                      >
                        {skill}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default EditProfileScreen;
