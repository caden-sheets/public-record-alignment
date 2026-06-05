import { StyleSheet, Text, View } from 'react-native';
import { Colors, spacing } from '../theme';
import { TimelineEventItem } from '../types';

type TimelineEventProps = {
  event: TimelineEventItem;
};

export function TimelineEvent({ event }: TimelineEventProps) {
  return (
    <View style={styles.eventRow}>
      <View style={styles.marker} />
      <View style={styles.textGroup}>
        <Text style={styles.date}>{event.date}</Text>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.description}>{event.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  eventRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  marker: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.accent,
    marginTop: 6,
  },
  textGroup: {
    flex: 1,
  },
  date: {
    color: Colors.textMuted,
    fontSize: 12,
    marginBottom: 2,
  },
  title: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  description: {
    color: Colors.textMuted,
    lineHeight: 20,
  },
});