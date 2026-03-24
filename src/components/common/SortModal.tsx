import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { X, Check, TrendingUp, Calendar, DollarSign, Clock } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';

const { height } = Dimensions.get('window');

export type SortOption = 'relevance' | 'prize-high' | 'prize-low' | 'deadline-near' | 'deadline-far' | 'newest' | 'popular';

interface SortModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (sortBy: SortOption) => void;
  currentSort: SortOption;
}

export const SortModal: React.FC<SortModalProps> = ({
  visible,
  onClose,
  onSelect,
  currentSort,
}) => {
  const { isDarkMode } = useThemeStore();

  const sortOptions: Array<{
    value: SortOption;
    label: string;
    description: string;
    icon: any;
  }> = [
    {
      value: 'relevance',
      label: 'Most Relevant',
      description: 'Based on your interests',
      icon: TrendingUp,
    },
    {
      value: 'prize-high',
      label: 'Prize: High to Low',
      description: 'Highest prize pool first',
      icon: DollarSign,
    },
    {
      value: 'prize-low',
      label: 'Prize: Low to High',
      description: 'Lowest prize pool first',
      icon: DollarSign,
    },
    {
      value: 'deadline-near',
      label: 'Deadline: Nearest First',
      description: 'Ending soon',
      icon: Clock,
    },
    {
      value: 'deadline-far',
      label: 'Deadline: Farthest First',
      description: 'Most time remaining',
      icon: Clock,
    },
    {
      value: 'newest',
      label: 'Newest First',
      description: 'Recently added',
      icon: Calendar,
    },
    {
      value: 'popular',
      label: 'Most Popular',
      description: 'Trending hackathons',
      icon: TrendingUp,
    },
  ];

  const handleSelect = (option: SortOption) => {
    onSelect(option);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/50">
        <Animated.View
          entering={FadeInDown.duration(300)}
          className={`rounded-t-[32px] ${
            isDarkMode ? 'bg-slate-950' : 'bg-white'
          }`}
          style={{ maxHeight: height * 0.7 }}
        >
          {/* Header */}
          <View className={`flex-row items-center justify-between p-6 border-b ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
            <Text className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Sort By
            </Text>
            <TouchableOpacity
              onPress={onClose}
              className={`w-10 h-10 rounded-full items-center justify-center ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}
            >
              <X size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            </TouchableOpacity>
          </View>

          {/* Sort Options */}
          <View className="px-6 py-4">
            {sortOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = currentSort === option.value;

              return (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => handleSelect(option.value)}
                  className={`flex-row items-center p-4 rounded-2xl mb-3 border ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600'
                      : isDarkMode
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-slate-50 border-slate-100'
                  }`}
                >
                  <View
                    className={`w-10 h-10 rounded-xl items-center justify-center ${
                      isSelected
                        ? 'bg-white/20'
                        : isDarkMode
                        ? 'bg-slate-800'
                        : 'bg-white'
                    }`}
                  >
                    <Icon
                      size={20}
                      color={isSelected ? '#ffffff' : isDarkMode ? '#94a3b8' : '#64748b'}
                    />
                  </View>

                  <View className="flex-1 ml-4">
                    <Text
                      className={`font-bold text-base ${
                        isSelected
                          ? 'text-white'
                          : isDarkMode
                          ? 'text-white'
                          : 'text-slate-900'
                      }`}
                    >
                      {option.label}
                    </Text>
                    <Text
                      className={`text-sm mt-0.5 ${
                        isSelected
                          ? 'text-white/80'
                          : isDarkMode
                          ? 'text-slate-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {option.description}
                    </Text>
                  </View>

                  {isSelected && (
                    <View className="w-6 h-6 rounded-full bg-white items-center justify-center">
                      <Check size={16} color="#3b82f6" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <View className="h-6" />
        </Animated.View>
      </View>
    </Modal>
  );
};
