switch (process.env.STUDY_HUB_PLATFORM) {
  case 'windows':
    module.exports = require('./config/metro/windows');
    break;
  case 'linux': {
    const { getDefaultConfig } = require('@react-native/metro-config');
    const { withLinuxPlatform } = require('react-native-gtkx/metro');
    module.exports = withLinuxPlatform(getDefaultConfig(__dirname));
    break;
  }
  default: {
    const { getDefaultConfig } = require('expo/metro-config');
    module.exports = getDefaultConfig(__dirname);
  }
}
