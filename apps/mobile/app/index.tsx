import React from 'react';
import { SafeAreaView, StatusBar, Text, View, StyleSheet, FlatList } from 'react-native';
import Constants from 'expo-constants';
import type { User } from '@travelbuddy/shared/types';

const API_URL = Constants?.expoConfig?.extra?.API_URL || process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

// Use shared `User` type from the monorepo

export default function App() {
  const [users, setUsers] = React.useState<User[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch(`${API_URL}/users`)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((e) => setError(String(e)));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>TravelBuddy+</Text>
        <Text style={styles.subtitle}>Users from API</Text>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={users}
        keyExtractor={(u) => u.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardText}>{item.email}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8fa' },
  header: { padding: 16, paddingTop: 24 },
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { color: '#666', marginTop: 4 },
  error: { color: 'red', padding: 16 },
  card: { backgroundColor: 'white', padding: 16, marginHorizontal: 16, marginVertical: 8, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 },
  cardTitle: { fontSize: 18, fontWeight: '600' },
  cardText: { color: '#444', marginTop: 4 },
});
