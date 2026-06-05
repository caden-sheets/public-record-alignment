import { StyleSheet, Text, View } from 'react-native';
import { Colors, radius, spacing } from '../theme';

type ContextFlagProps = {
  label: string;
};

export function ContextFlag({ label }: ContextFlagProps) {
  return (
    <View style={styles.tag}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    backgroundColor: Colors.accentSoft,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
  },
  text: {
    color: Colors.surface,
    fontSize: 12,
    fontWeight: '600',
  },
});