const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = mergeConfig(getDefaultConfig(__dirname), {
  // You can add custom Metro options here if needed later
});

module.exports = withNativeWind(config, { input: './global.css' });
