import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { Colors, spacing, radius } from '../theme';
import { appNotes } from '../data/mockData';

export function SettingsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.title}>Settings & Open Source Info</Text>
        <Text style={styles.subtitle}>
          Public Record Alignment is a source-available prototype built for civic research and community review.
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>App version</Text>
        <Text style={styles.cardText}>{appNotes.version}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Last updated</Text>
        <Text style={styles.cardText}>{appNotes.lastUpdated}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>License</Text>
        <Text style={styles.cardText}>PolyForm Noncommercial License 1.0.0</Text>
      </View>
      <View style={styles.linksSection}>
        <Link href="/why-this-rating" style={styles.linkButton}>
          <Text style={styles.linkLabel}>Why this rating</Text>
        </Link>
        <Link href="/evidence" style={styles.linkButton}>
          <Text style={styles.linkLabel}>Evidence & Methodology</Text>
        </Link>
      </View>
      <View style={styles.noticeBox}>
        <Text style={styles.noticeTitle}>Non-Commercial Use</Text>
        <Text style={styles.noticeText}>
          This prototype is intended for evaluation, design, and civic intelligence learning. It is not connected to any real data sources.
        </Text>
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
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  cardText: {
    color: Colors.textMuted,
    lineHeight: 20,
  },
  linksSection: {
    marginTop: spacing.sm,
  },
  linkButton: {
    backgroundColor: Colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  linkLabel: {
    color: Colors.accent,
    fontWeight: '700',
  },
  noticeBox: {
    marginTop: spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: spacing.md,
  },
  noticeTitle: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  noticeText: {
    color: Colors.textMuted,
    lineHeight: 20,
  },
});