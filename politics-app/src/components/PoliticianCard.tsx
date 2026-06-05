import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AlignmentScoreBadge } from './AlignmentScoreBadge';
import { ContextFlag } from './ContextFlag';
import { Colors, radius, spacing } from '../theme';
import { PoliticianProfile, WatchlistEntry } from '../types';

type PoliticianCardProps = {
  profile: PoliticianProfile | WatchlistEntry;
  onPress?: () => void;
};

export function PoliticianCard({ profile, onPress }: PoliticianCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.row}>
        <View style={styles.copy}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.subtext}>{profile.role}</Text>
          <Text style={styles.detail}>{profile.jurisdiction}</Text>
        </View>
        <AlignmentScoreBadge score={profile.score ?? 0} />
      </View>
      {'summary' in profile ? <Text style={styles.summary}>{profile.summary}</Text> : null}
      {'contextFlags' in profile && profile.contextFlags?.length ? (
        <View style={styles.flagsRow}>
          {profile.contextFlags.map((flag) => (
            <ContextFlag key={flag} label={flag} />
          ))}
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardPressed: {
    opacity: 0.85,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  copy: {
    flex: 1,
  },
  name: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  subtext: {
    color: Colors.accentSoft,
    fontSize: 14,
    marginTop: 4,
  },
  detail: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  summary: {
    color: Colors.textMuted,
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  flagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
});