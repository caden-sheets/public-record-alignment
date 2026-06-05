import { StyleSheet, Text, View } from 'react-native';
import { Colors, radius, spacing } from '../theme';
import { SourceReference } from '../types';

type SourceCardProps = {
  source: SourceReference;
};

export function SourceCard({ source }: SourceCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{source.title}</Text>
      <Text style={styles.meta}>{source.type} · {source.origin}</Text>
      <Text style={styles.summary}>{source.summary}</Text>
      <Text style={styles.link}>{source.link}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  title: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  meta: {
    color: Colors.textMuted,
    fontSize: 12,
    marginBottom: 10,
  },
  summary: {
    color: Colors.textMuted,
    lineHeight: 20,
    marginBottom: 10,
  },
  link: {
    color: Colors.accent,
    fontSize: 13,
  },
});