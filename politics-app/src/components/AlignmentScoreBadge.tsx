import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../theme';

type AlignmentScoreBadgeProps = {
  score: number;
};

export function AlignmentScoreBadge({ score }: AlignmentScoreBadgeProps) {
  const variant = score >= 85 ? styles.strong : score >= 70 ? styles.positive : styles.moderate;

  return (
    <View style={[styles.badge, variant]}>
      <Text style={styles.label}>Alignment</Text>
      <Text style={styles.score}>{score}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minWidth: 100,
  },
  label: {
    color: Colors.textMuted,
    fontSize: 12,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  score: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  strong: {
    borderColor: Colors.positive,
    borderWidth: 1,
  },
  positive: {
    borderColor: Colors.accent,
    borderWidth: 1,
  },
  moderate: {
    borderColor: Colors.caution,
    borderWidth: 1,
  },
});
