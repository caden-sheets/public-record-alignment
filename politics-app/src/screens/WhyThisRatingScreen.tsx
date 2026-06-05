import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors, radius, spacing } from '../theme';
import { getAlignmentLabel } from '../utils/format';

export function WhyThisRatingScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.title}>Why This Rating</Text>
        <Text style={styles.subtitle}>
          Ratings are derived from public records, documented practices, and civic engagement indicators.
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Alignment categories</Text>
        {['Strong alignment', 'Positive alignment', 'Moderate alignment', 'Emerging alignment'].map((value) => (
          <View key={value} style={styles.row}>
            <View style={styles.dot} />
            <Text style={styles.cardText}>{value}</Text>
          </View>
        ))}
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>What we look for</Text>
        <Text style={styles.cardText}>Public disclosure, consistency with documents, and clarity of process.</Text>
        <Text style={styles.cardText}>Open records and transparent communication are the foundation for a rating that focuses on civic alignment.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sample interpretation</Text>
        <Text style={styles.cardText}>{getAlignmentLabel(82)} is shown when documentation is strong and engagement is routine.</Text>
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
  card: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  cardTitle: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  cardText: {
    color: Colors.textMuted,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
  },
});