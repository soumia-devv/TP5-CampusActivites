import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const activite = activites.find(item => item.id === id);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Activité introuvable</Text>
        <Pressable onPress={() => router.replace('/activites')}>
          <Text style={styles.link}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  const restantes = activite.capacite - activite.inscrits;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{activite.titre}</Text>
      <Text>Catégorie : {activite.categorie}</Text>
      <Text>Lieu : {activite.lieu}</Text>
      <Text>Description : {activite.description}</Text>
      <Text>Capacité : {activite.capacite}</Text>
      <Text>Inscrits : {activite.inscrits}</Text>
      <Text>Places restantes : {restantes}</Text>
      <Text>
        Statut : {restantes === 0 ? 'Complète' : 'Disponible'}
      </Text>

      <Pressable onPress={() => router.back()} style={styles.button}>
        <Text style={styles.buttonText}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f4f6fa',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  link: {
    color: 'blue',
    marginTop: 15,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    marginTop: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
