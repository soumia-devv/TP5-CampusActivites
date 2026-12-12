
import { StyleSheet, Text, View } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>À propos</Text>
      <Text style={styles.text}>Application CampusActivités</Text>
      <Text style={styles.text}>IAIL S5</Text>
      <Text style={styles.text}>Faculté des Sciences Appliquées - Ouarzazate</Text>
      <Text style={styles.text}>Année universitaire 2026-2027</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f4f6fa',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
});
