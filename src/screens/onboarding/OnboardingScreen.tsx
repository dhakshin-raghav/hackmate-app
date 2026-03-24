import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInDown,
} from 'react-native-reanimated';
import { Rocket, Users, Calendar } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { Button } from '../../components/common/Button';

const { width } = Dimensions.get('window');

interface OnboardingSlide {
  id: number;
  icon: any;
  title: string;
  description: string;
  color: string;
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    icon: Rocket,
    title: 'Discover Hackathons',
    description: 'Browse all upcoming hackathons from Devpost, MLH, HackerEarth, and more in one place.',
    color: '#3b82f6',
  },
  {
    id: 2,
    icon: Users,
    title: 'Find Teammates',
    description: 'Connect with college students who share your passion and build amazing projects together.',
    color: '#8b5cf6',
  },
  {
    id: 3,
    icon: Calendar,
    title: 'Never Miss a Deadline',
    description: 'Get notified about registration deadlines, submission dates, and results.',
    color: '#f59e0b',
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const { isDarkMode } = useThemeStore();
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useSharedValue(0);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setCurrentIndex(index);
    scrollX.value = offsetX;
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      scrollRef.current?.scrollTo({
        x: width * (currentIndex + 1),
        animated: true,
      });
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <SafeAreaView
      className={`flex-1 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}
      edges={[]}
    >
      {/* Skip Button */}
      <View className="px-6 py-4 flex-row justify-end">
        <TouchableOpacity onPress={handleSkip}>
          <Text className="text-blue-600 font-bold text-base">Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {slides.map((slide) => (
          <View key={slide.id} style={{ width }} className="flex-1 px-6">
            <Animated.View
              entering={FadeInDown.delay(200)}
              className="flex-1 items-center justify-center"
            >
              {/* Icon Circle */}
              <View
                className="w-32 h-32 rounded-full items-center justify-center mb-12"
                style={{ backgroundColor: slide.color + '20' }}
              >
                <slide.icon size={64} color={slide.color} />
              </View>

              {/* Title */}
              <Text
                className={`text-4xl font-black text-center mb-6 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {slide.title}
              </Text>

              {/* Description */}
              <Text
                className={`text-lg text-center leading-7 px-8 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {slide.description}
              </Text>
            </Animated.View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Section */}
      <View className="px-6 pb-8">
        {/* Pagination Dots */}
        <View className="flex-row justify-center mb-8">
          {slides.map((_, index) => {
            const isActive = index === currentIndex;
            const dotWidth = isActive ? 32 : 8;
            const dotBg = isActive
              ? '#3b82f6'
              : isDarkMode
              ? '#475569'
              : '#cbd5e1';

            return (
              <View
                key={index}
                className="h-2 rounded-full mx-1"
                style={{ width: dotWidth, backgroundColor: dotBg }}
              />
            );
          })}
        </View>

        {/* Next Button */}
        <Button
          title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          variant="primary"
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;
