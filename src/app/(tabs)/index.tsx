
import { StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';
import { getActivitesCompletes, getActivitesDisponibles } from '../../data/calculs';

export default function HomeScreen() {
  const disponibles = getActivitesDisponibles().length;
  const completes = getActivitesCompletes().length;

  const restantes = activites.reduce(
    (total, item) => total + item.capacite - item.inscrits,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>
      <Text style={styles.subtitle}>Bienvenue !</Text>

      <View style={styles.card}>
        <Text>Nombre total d'activités</Text>
        <Text style={styles.number}>{activites.length}</Text>
      </View>

      <View style={styles.card}>
        <Text>Activités disponibles</Text>
        <Text style={styles.number}>{disponibles}</Text>
      </View>

      <View style={styles.card}>
        <Text>Activités complètes</Text>
        <Text style={styles.number}>{completes}</Text>
      </View>

      <View style={styles.card}>
        <Text>Places restantes</Text>
        <Text style={styles.number}>{restantes}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f4f6fa',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 25,
  },
  card: {
    backgroundColor: 'white',
    padding: 18,
    marginBottom: 12,
    borderRadius: 12,
  },
  number: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    color: '#2563eb',
  },
});
