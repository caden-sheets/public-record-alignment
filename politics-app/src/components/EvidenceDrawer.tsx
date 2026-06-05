import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, radius, spacing } from '../theme';
import { EvidenceItem } from '../types';

type EvidenceDrawerProps = {
  evidence: EvidenceItem;
};

export function EvidenceDrawer({ evidence }: EvidenceDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.card}>
      <Pressable onPress={() => setOpen((prev) => !prev)} style={styles.header}>
        <Text style={styles.title}>{evidence.title}</Text>
        <Text style={styles.toggle}>{open ? 'Hide' : 'View'}</Text>
      </Pressable>
      <Text style={styles.summary}>{evidence.summary}</Text>
      {open ? <Text style={styles.detail}>{evidence.detail}</Text> : null}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  toggle: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  summary: {
    color: Colors.textMuted,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  detail: {
    color: Colors.text,
    lineHeight: 20,
  },
});