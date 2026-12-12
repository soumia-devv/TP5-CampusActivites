
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function ActivitesScreen() {
  const params = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const [categorie, setCategorie] = useState(params.categorie || 'tous');
  const [disponibles, setDisponibles] = useState(params.disponibles === '1');

  const liste = activites.filter(item => {
    const bonneCategorie =
      categorie === 'tous' || item.categorie === categorie;

    const estDisponible = item.capacite > item.inscrits;

    return bonneCategorie && (!disponibles || estDisponible);
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des activités</Text>

      <View style={styles.filters}>
        {['tous', 'atelier', 'conference', 'visite', 'forum'].map(cat => (
          <Pressable
            key={cat}
            style={[styles.filter, categorie === cat && styles.active]}
            onPress={() => setCategorie(cat)}
          >
            <Text style={categorie === cat ? styles.activeText : {}}>
              {cat}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={[styles.filter, disponibles && styles.active]}
        onPress={() => setDisponibles(!disponibles)}
      >
        <Text style={disponibles ? styles.activeText : {}}>
          {disponibles ? 'Toutes les activités' : 'Disponibles seulement'}
        </Text>
      </Pressable>

      <Text>{liste.length} activité(s) trouvée(s)</Text>

      <FlatList
        data={liste}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const restantes = item.capacite - item.inscrits;

          return (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/activites/${item.id}`)}
            >
              <Text style={styles.name}>{item.titre}</Text>
              <Text>Catégorie : {item.categorie}</Text>
              <Text>Lieu : {item.lieu}</Text>
              <Text>Places restantes : {restantes}</Text>
              <Text>Statut : {restantes === 0 ? 'Complète' : 'Disponible'}</Text>
              <Text style={styles.link}>Voir les détails →</Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f4f6fa' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  filter: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    margin: 4,
  },
  active: { backgroundColor: '#2563eb' },
  activeText: { color: 'white' },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  name: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  link: { color: '#2563eb', marginTop: 10, fontWeight: 'bold' },
});
