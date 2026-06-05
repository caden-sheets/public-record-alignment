import { StyleSheet, Text, View } from 'react-native';
import { Colors, radius, spacing } from '../theme';
import { MetricBreakdown } from '../types';

type MetricBreakdownCardProps = {
  metric: MetricBreakdown;
};

export function MetricBreakdownCard({ metric }: MetricBreakdownCardProps) {
  const color = metric.score >= 80 ? Colors.positive : metric.score >= 65 ? Colors.accent : Colors.caution;

  return (
    <View style={styles.card}>
      <View style={[styles.scorePill, { backgroundColor: color }]}> 
        <Text style={styles.scoreText}>{metric.score}%</Text>
      </View>
      <View style={styles.copy}>
        <Text style={styles.label}>{metric.label}</Text>
        <Text style={styles.details}>{metric.details}</Text>
      </View>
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
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  scorePill: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreText: {
    color: Colors.surface,
    fontSize: 18,
    fontWeight: '700',
  },
  copy: {
    flex: 1,
  },
  label: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  details: {
    color: Colors.textMuted,
    lineHeight: 20,
  },
});