import { StyleSheet, Text, View } from 'react-native';
import { Colors, radius, spacing } from '../theme';

type MethodologySectionProps = {
  title: string;
  items: string[];
};

export function MethodologySection({ title, items }: MethodologySectionProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>{title}</Text>
      {items.map((item) => (
        <View key={item} style={styles.itemRow}>
          <View style={styles.bullet} />
          <Text style={styles.itemText}>{item}</Text>
        </View>
      ))}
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
  heading: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  itemRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
    marginTop: 6,
  },
  itemText: {
    flex: 1,
    color: Colors.textMuted,
    lineHeight: 20,
  },
});