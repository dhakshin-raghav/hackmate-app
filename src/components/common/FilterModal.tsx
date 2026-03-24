import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { X, Check, DollarSign, MapPin } from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from './Button';

const { height } = Dimensions.get('window');

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
  currentFilters: {
    platforms: string[];
    locationTypes: string[];
    themes: string[];
    prizeRange: { min: number; max: number } | null;
  };
}

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  onApply,
  currentFilters,
}) => {
  const { isDarkMode } = useThemeStore();
  
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(currentFilters.platforms);
  const [selectedLocationTypes, setSelectedLocationTypes] = useState<string[]>(currentFilters.locationTypes);
  const [selectedThemes, setSelectedThemes] = useState<string[]>(currentFilters.themes);
  const [selectedPrizeRange, setSelectedPrizeRange] = useState<string>('all');

  const platforms = ['Devpost', 'MLH', 'HackerRank', 'HackerEarth', 'Unstop'];
  const locationTypes = ['Online', 'Hybrid', 'In-person'];
  const themes = [
    'AI/ML',
    'Web3/Blockchain',
    'Healthcare',
    'FinTech',
    'Climate',
    'Education',
    'IoT',
    'Gaming',
    'Open Innovation',
  ];
  const prizeRanges = [
    { label: 'All Prizes', value: 'all', min: 0, max: 1000000 },
    { label: '$0 - $10K', value: '0-10k', min: 0, max: 10000 },
    { label: '$10K - $25K', value: '10k-25k', min: 10000, max: 25000 },
    { label: '$25K - $50K', value: '25k-50k', min: 25000, max: 50000 },
    { label: '$50K+', value: '50k+', min: 50000, max: 1000000 },
  ];

  const toggleSelection = (item: string, list: string[], setList: (list: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleApply = () => {
    const selectedRange = prizeRanges.find(r => r.value === selectedPrizeRange);
    onApply({
      platforms: selectedPlatforms,
      locationTypes: selectedLocationTypes,
      themes: selectedThemes,
      prizeRange: selectedRange && selectedRange.value !== 'all' 
        ? { min: selectedRange.min, max: selectedRange.max }
        : null,
    });
    onClose();
  };

  const handleClearAll = () => {
    setSelectedPlatforms([]);
    setSelectedLocationTypes([]);
    setSelectedThemes([]);
    setSelectedPrizeRange('all');
  };

  const activeFiltersCount = 
    selectedPlatforms.length + 
    selectedLocationTypes.length + 
    selectedThemes.length + 
    (selectedPrizeRange !== 'all' ? 1 : 0);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/50">
        <Animated.View
          entering={FadeInUp.duration(300)}
          className={`rounded-t-[32px] ${
            isDarkMode ? 'bg-slate-950' : 'bg-white'
          }`}
          style={{ maxHeight: height * 0.85 }}
        >
          {/* Header */}
          <View className={`flex-row items-center justify-between p-6 border-b ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
            <View>
              <Text className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Filters
              </Text>
              {activeFiltersCount > 0 && (
                <Text className="text-blue-600 font-bold text-sm mt-1">
                  {activeFiltersCount} active
                </Text>
              )}
            </View>
            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={handleClearAll}
                className={`px-4 py-2 rounded-xl ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}
              >
                <Text className="text-blue-600 font-bold">Clear All</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={onClose}
                className={`w-10 h-10 rounded-full items-center justify-center ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}
              >
                <X size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} className="px-6 py-4">
            {/* Platform Filter */}
            <FilterSection title="Platform" icon={MapPin} isDarkMode={isDarkMode}>
              <View className="flex-row flex-wrap gap-2">
                {platforms.map((platform) => (
                  <FilterChip
                    key={platform}
                    label={platform}
                    selected={selectedPlatforms.includes(platform)}
                    onPress={() => toggleSelection(platform, selectedPlatforms, setSelectedPlatforms)}
                    isDarkMode={isDarkMode}
                  />
                ))}
              </View>
            </FilterSection>

            {/* Location Type Filter */}
            <FilterSection title="Location" icon={MapPin} isDarkMode={isDarkMode}>
              <View className="flex-row flex-wrap gap-2">
                {locationTypes.map((type) => (
                  <FilterChip
                    key={type}
                    label={type}
                    selected={selectedLocationTypes.includes(type)}
                    onPress={() => toggleSelection(type, selectedLocationTypes, setSelectedLocationTypes)}
                    isDarkMode={isDarkMode}
                  />
                ))}
              </View>
            </FilterSection>

            {/* Theme Filter */}
            <FilterSection title="Themes" icon={MapPin} isDarkMode={isDarkMode}>
              <View className="flex-row flex-wrap gap-2">
                {themes.map((theme) => (
                  <FilterChip
                    key={theme}
                    label={theme}
                    selected={selectedThemes.includes(theme)}
                    onPress={() => toggleSelection(theme, selectedThemes, setSelectedThemes)}
                    isDarkMode={isDarkMode}
                  />
                ))}
              </View>
            </FilterSection>

            {/* Prize Range Filter */}
            <FilterSection title="Prize Pool" icon={DollarSign} isDarkMode={isDarkMode}>
              <View className="gap-2">
                {prizeRanges.map((range) => (
                  <TouchableOpacity
                    key={range.value}
                    onPress={() => setSelectedPrizeRange(range.value)}
                    className={`flex-row items-center justify-between p-4 rounded-2xl border ${
                      selectedPrizeRange === range.value
                        ? 'bg-blue-600 border-blue-600'
                        : isDarkMode
                        ? 'bg-slate-900 border-slate-800'
                        : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <Text
                      className={`font-bold ${
                        selectedPrizeRange === range.value
                          ? 'text-white'
                          : isDarkMode
                          ? 'text-slate-300'
                          : 'text-slate-700'
                      }`}
                    >
                      {range.label}
                    </Text>
                    {selectedPrizeRange === range.value && (
                      <Check size={20} color="white" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </FilterSection>

            <View className="h-8" />
          </ScrollView>

          {/* Bottom Actions */}
          <View className={`p-6 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
            <Button
              title={`Show Results ${activeFiltersCount > 0 ? `(${activeFiltersCount} filters)` : ''}`}
              onPress={handleApply}
              className="w-full"
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

// Sub-components
interface FilterSectionProps {
  title: string;
  icon: any;
  isDarkMode: boolean;
  children: React.ReactNode;
}

const FilterSection: React.FC<FilterSectionProps> = ({ title, icon: Icon, isDarkMode, children }) => (
  <View className="mb-6">
    <View className="flex-row items-center mb-3">
      <Icon size={18} color={isDarkMode ? '#94a3b8' : '#64748b'} />
      <Text className={`text-base font-bold ml-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </Text>
    </View>
    {children}
  </View>
);

interface FilterChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  isDarkMode: boolean;
}

const FilterChip: React.FC<FilterChipProps> = ({ label, selected, onPress, isDarkMode }) => (
  <TouchableOpacity
    onPress={onPress}
    className={`px-4 py-2.5 rounded-full border ${
      selected
        ? 'bg-blue-600 border-blue-600'
        : isDarkMode
        ? 'bg-slate-900 border-slate-800'
        : 'bg-slate-50 border-slate-100'
    }`}
  >
    <Text
      className={`font-bold text-sm ${
        selected ? 'text-white' : isDarkMode ? 'text-slate-300' : 'text-slate-700'
      }`}
    >
      {label}
    </Text>
  </TouchableOpacity>
);
