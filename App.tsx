import { StyleSheet, Text, View } from 'react-native';
//this is a comment
export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          Study Hub
        </Text>
        <Text style={styles.description}>Tu espacio de estudio.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6fb',
    padding: 24,
  },
  content: {
    maxWidth: 480,
    width: '100%',
    padding: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  title: {
    color: '#16213b',
    fontSize: 36,
    fontWeight: '700',
  },
  description: {
    marginTop: 8,
    color: '#465472',
    fontSize: 18,
  },
});
