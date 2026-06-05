import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { EvidenceDrawer } from '../components/EvidenceDrawer';
import { MethodologySection } from '../components/MethodologySection';
import { SourceCard } from '../components/SourceCard';
import { Colors, spacing } from '../theme';
import { overviewSources, politicians } from '../data/mockData';

export function EvidenceMethodologyScreen() {
  const profile = politicians[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.title}>Evidence & Methodology</Text>
        <Text style={styles.subtitle}>
          This page shows the sample evidence and process notes that inform the prototype’s alignment scores.
        </Text>
      </View>
      <View style={styles.cardList}>
        {overviewSources.map((source) => (
          <SourceCard key={source.id} source={source} />
        ))}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sample Evidence</Text>
        {profile.evidence.map((evidence) => (
          <EvidenceDrawer key={evidence.id} evidence={evidence} />
        ))}
      </View>
      <MethodologySection title="Methodology principles" items={profile.methodology} />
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
  cardList: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
});