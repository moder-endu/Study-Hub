module.exports = {
  // Register GTKX only for Linux so its runtime is excluded from Windows Metro.
  dependencies:
    process.env.STUDY_HUB_PLATFORM === 'linux'
      ? { 'react-native-gtkx': {} }
      : {},
};
