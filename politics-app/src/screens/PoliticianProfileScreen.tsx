import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AlignmentScoreBadge } from '../components/AlignmentScoreBadge';
import { ContextFlag } from '../components/ContextFlag';
import { MetricBreakdownCard } from '../components/MetricBreakdownCard';
import { SourceCard } from '../components/SourceCard';
import { TimelineEvent } from '../components/TimelineEvent';
import { Colors, spacing } from '../theme';
import { politicians } from '../data/mockData';
import { getAlignmentLabel } from '../utils/format';

export function PoliticianProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const profile = politicians.find((item) => item.id === id);

  if (!profile) {
    return (
      <View style={styles.fallbackContainer}>
        <Text style={styles.fallbackTitle}>Profile not found</Text>
        <Text style={styles.fallbackText}>Select a profile from the Accountability Feed to view details.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>{profile.role}</Text>
          <Text style={styles.location}>{profile.jurisdiction} · {profile.affiliation}</Text>
        </View>
        <AlignmentScoreBadge score={profile.score} />
      </View>
      <Text style={styles.alignmentLabel}>{getAlignmentLabel(profile.score)}</Text>
      <Text style={styles.summary}>{profile.summary}</Text>
      <View style={styles.flagsRow}>
        {profile.contextFlags.map((flag) => (
          <ContextFlag key={flag} label={flag} />
        ))}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Metric Breakdown</Text>
        {profile.topMetrics.map((metric) => (
          <MetricBreakdownCard key={metric.id} metric={metric} />
        ))}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent public record activity</Text>
        {profile.timeline.map((event) => (
          <TimelineEvent key={event.id} event={event} />
        ))}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sources</Text>
        {profile.sources.map((source) => (
          <SourceCard key={source.id} source={source} />
        ))}
      </View>
      <View style={styles.navigationRow}>
        <Text style={styles.smallLink} onPress={() => router.push('/why-this-rating')}>
          Why this rating
        </Text>
        <Text style={styles.smallLink} onPress={() => router.push('/evidence')}>
          Evidence & Methodology
        </Text>
      </View>
      <Text style={styles.footer}>Last update: {profile.lastUpdate}</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  name: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  role: {
    color: Colors.accentSoft,
    fontSize: 14,
    marginBottom: 2,
  },
  location: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  alignmentLabel: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  summary: {
    color: Colors.textMuted,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  flagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  navigationRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  smallLink: {
    color: Colors.accent,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  footer: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: spacing.sm,
  },
  fallbackContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: Colors.background,
  },
  fallbackTitle: {
    color: Colors.text,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  fallbackText: {
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
});