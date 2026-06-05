import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PoliticianCard } from '../components/PoliticianCard';
import { Colors, radius, spacing } from '../theme';
import { watchlist } from '../data/mockData';

export function WatchlistScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.title}>Watchlist</Text>
        <Text style={styles.subtitle}>
          Track representatives with active alignment assessments and review updates in one place.
        </Text>
      </View>
      <View style={styles.list}>
        {watchlist.length ? (
          watchlist.map((item) => (
            <PoliticianCard
              key={item.id}
              profile={item}
              onPress={() => router.push(`/profile/${item.id}`)}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Your watchlist is empty. Add a few profiles when you want to save them for closer review.</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  title: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: spacing.sm,
  },
  subtitle: {
    color: Colors.textMuted,
    lineHeight: 22,
  },
  list: {
    marginTop: spacing.sm,
  },
  emptyState: {
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyText: {
    color: Colors.textMuted,
    lineHeight: 22,
  },
});