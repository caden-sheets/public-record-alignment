import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PoliticianCard } from '../components/PoliticianCard';
import { Colors, spacing } from '../theme';
import { politicians } from '../data/mockData';

export function AccountabilityFeedScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.title}>Accountability Feed</Text>
        <Text style={styles.subtitle}>
          Explore public record summaries, source evidence, and civic alignment data for the current sample of representatives.
        </Text>
      </View>

      <View style={styles.linksRow}>
        <Text style={styles.link} onPress={() => router.push('/why-this-rating')}>
          Why this rating
        </Text>
        <Text style={styles.link} onPress={() => router.push('/evidence')}>
          Evidence & Methodology
        </Text>
      </View>

      <View style={styles.list}>
        {politicians.map((politician) => (
          <PoliticianCard
            key={politician.id}
            profile={politician}
            onPress={() => router.push(`/profile/${politician.id}`)}
          />
        ))}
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
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  link: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  list: {
    marginTop: spacing.sm,
  },
});