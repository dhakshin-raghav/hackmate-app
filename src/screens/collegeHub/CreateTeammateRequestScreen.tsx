import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Search,
  Users,
  Calendar,
  Plus,
  X,
  ChevronDown,
} from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { useAppStore } from '../../stores/appStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

interface CreateTeammateRequestScreenProps {
  navigation: any;
  route?: { params?: { hackathonId?: string } };
}

const SKILL_OPTIONS = [
  'React', 'React Native', 'Node.js', 'Python', 'TypeScript', 'JavaScript',
  'Java', 'C++', 'Go', 'Rust', 'Flutter', 'Swift', 'Kotlin',
  'Machine Learning', 'AI', 'Data Science', 'TensorFlow', 'PyTorch',
  'UI/UX Design', 'Figma', 'Adobe XD', 'Sketch',
  'Blockchain', 'Web3', 'Solidity', 'Smart Contracts',
  'DevOps', 'AWS', 'Docker', 'Kubernetes',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Firebase',
];

const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Any'];

const CreateTeammateRequestScreen: React.FC<CreateTeammateRequestScreenProps> = ({
  navigation,
  route,
}) => {
  const { isDarkMode } = useThemeStore();
  const { hackathons } = useAppStore();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedHackathon, setSelectedHackathon] = useState<string | null>(
    route?.params?.hackathonId || null
  );
  const [customHackathonName, setCustomHackathonName] = useState('');
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);
  const [preferredSkills, setPreferredSkills] = useState<string[]>([]);
  const [teamSize, setTeamSize] = useState(2);
  const [experienceLevel, setExperienceLevel] = useState('Any');
  const [deadline, setDeadline] = useState('');
  const [showSkillPicker, setShowSkillPicker] = useState<'required' | 'preferred' | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSkillToggle = (skill: string, type: 'required' | 'preferred') => {
    if (type === 'required') {
      setRequiredSkills((prev) =>
        prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
      );
    } else {
      setPreferredSkills((prev) =>
        prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
      );
    }
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }
    if (!selectedHackathon && !customHackathonName.trim()) {
      Alert.alert('Error', 'Please select or enter a hackathon');
      return;
    }
    if (requiredSkills.length === 0) {
      Alert.alert('Error', 'Please select at least one required skill');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'Teammate request posted!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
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
          New Request
        </Text>
        <View style={{ width: 60 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 24 }}
        >
          {/* Title */}
          <View className="mb-6">
            <Text
              className={`text-sm font-bold mb-2 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Title *
            </Text>
            <Input
              placeholder="e.g., Need a UI Designer for HackMIT"
              value={title}
              onChangeText={setTitle}
            />
          </View>

          {/* Description */}
          <View className="mb-6">
            <Text
              className={`text-sm font-bold mb-2 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Description *
            </Text>
            <View
              className={`p-4 rounded-2xl border ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200'
              }`}
            >
              <TextInput
                placeholder="Describe your project idea and what kind of teammate you're looking for..."
                placeholderTextColor={isDarkMode ? '#475569' : '#94a3b8'}
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
                className={`text-base ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              />
            </View>
          </View>

          {/* Hackathon Selection */}
          <View className="mb-6">
            <Text
              className={`text-sm font-bold mb-2 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Hackathon *
            </Text>
            <Input
              placeholder="Enter hackathon name"
              value={customHackathonName}
              onChangeText={setCustomHackathonName}
              leftIcon={<Search size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />}
            />
            <Text
              className={`text-xs mt-2 ${
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              Or select from your bookmarked hackathons
            </Text>
          </View>

          {/* Required Skills */}
          <View className="mb-6">
            <Text
              className={`text-sm font-bold mb-2 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Required Skills *
            </Text>
            <View className="flex-row flex-wrap gap-2 mb-2">
              {requiredSkills.map((skill) => (
                <TouchableOpacity
                  key={skill}
                  onPress={() => handleSkillToggle(skill, 'required')}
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
              onPress={() => setShowSkillPicker('required')}
              className={`flex-row items-center justify-center p-4 rounded-2xl border border-dashed ${
                isDarkMode ? 'border-slate-700' : 'border-slate-300'
              }`}
            >
              <Plus size={20} color="#3b82f6" />
              <Text className="text-blue-600 font-bold ml-2">Add Skills</Text>
            </TouchableOpacity>
          </View>

          {/* Preferred Skills */}
          <View className="mb-6">
            <Text
              className={`text-sm font-bold mb-2 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Preferred Skills (Optional)
            </Text>
            <View className="flex-row flex-wrap gap-2 mb-2">
              {preferredSkills.map((skill) => (
                <TouchableOpacity
                  key={skill}
                  onPress={() => handleSkillToggle(skill, 'preferred')}
                  className={`flex-row items-center px-3 py-2 rounded-full ${
                    isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
                  }`}
                >
                  <Text
                    className={`font-bold text-sm mr-1 ${
                      isDarkMode ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {skill}
                  </Text>
                  <X size={14} color={isDarkMode ? '#cbd5e1' : '#475569'} />
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              onPress={() => setShowSkillPicker('preferred')}
              className={`flex-row items-center justify-center p-4 rounded-2xl border border-dashed ${
                isDarkMode ? 'border-slate-700' : 'border-slate-300'
              }`}
            >
              <Plus size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              <Text
                className={`font-bold ml-2 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Add Skills
              </Text>
            </TouchableOpacity>
          </View>

          {/* Team Size */}
          <View className="mb-6">
            <Text
              className={`text-sm font-bold mb-2 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Members Needed
            </Text>
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => setTeamSize(Math.max(1, teamSize - 1))}
                className={`w-12 h-12 rounded-full items-center justify-center ${
                  isDarkMode ? 'bg-slate-900' : 'bg-slate-100'
                }`}
              >
                <Text
                  className={`text-2xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  -
                </Text>
              </TouchableOpacity>
              <Text
                className={`text-3xl font-black mx-8 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {teamSize}
              </Text>
              <TouchableOpacity
                onPress={() => setTeamSize(Math.min(5, teamSize + 1))}
                className={`w-12 h-12 rounded-full items-center justify-center ${
                  isDarkMode ? 'bg-slate-900' : 'bg-slate-100'
                }`}
              >
                <Text
                  className={`text-2xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Experience Level */}
          <View className="mb-6">
            <Text
              className={`text-sm font-bold mb-2 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Experience Level
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {EXPERIENCE_LEVELS.map((level) => (
                <TouchableOpacity
                  key={level}
                  onPress={() => setExperienceLevel(level)}
                  className={`px-4 py-2 rounded-full ${
                    experienceLevel === level
                      ? 'bg-blue-600'
                      : isDarkMode
                      ? 'bg-slate-900'
                      : 'bg-slate-100'
                  }`}
                >
                  <Text
                    className={`font-bold text-sm ${
                      experienceLevel === level
                        ? 'text-white'
                        : isDarkMode
                        ? 'text-slate-400'
                        : 'text-slate-600'
                    }`}
                  >
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Submit Button */}
          <Button
            title="Post Request"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            variant="primary"
            size="lg"
            className="mt-4"
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Skill Picker Modal */}
      {showSkillPicker && (
        <View
          className="absolute inset-0 bg-black/50"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <TouchableOpacity
            className="flex-1"
            onPress={() => setShowSkillPicker(null)}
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
              <TouchableOpacity onPress={() => setShowSkillPicker(null)}>
                <X size={24} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View className="flex-row flex-wrap gap-2 pb-6">
                {SKILL_OPTIONS.map((skill) => {
                  const isSelected =
                    showSkillPicker === 'required'
                      ? requiredSkills.includes(skill)
                      : preferredSkills.includes(skill);
                  return (
                    <TouchableOpacity
                      key={skill}
                      onPress={() => handleSkillToggle(skill, showSkillPicker)}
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

export default CreateTeammateRequestScreen;
