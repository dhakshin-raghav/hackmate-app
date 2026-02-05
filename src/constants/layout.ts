import { Platform } from 'react-native';

export const TAB_BAR_HEIGHT = 64;
export const TAB_BAR_MARGIN = 20;

// This calculates the total space the bar occupies at the bottom
export const getTabBarHeight = (safeAreaBottom: number) => {
  const bottomOffset = Platform.OS === 'ios' ? safeAreaBottom : TAB_BAR_MARGIN;
  return TAB_BAR_HEIGHT + bottomOffset;
};