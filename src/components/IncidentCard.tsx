import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme from './theme';

type Props = { title: string; notes?: string; date?: string; onPress?: () => void };

export default function IncidentCard({ title, notes, date, onPress }: Props) {
  return (
    <AnimatedPressable style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          {notes ? <Text style={styles.notes} numberOfLines={2}>{notes}</Text> : null}
        </View>
        <View style={styles.meta}>
          {date ? <Text style={styles.date}>{date}</Text> : null}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.lg,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    ...Theme.Shadows.card,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  col: { flex: 1 },
  title: { color: Theme.Colors.textPrimary, fontWeight: '800', fontSize: 16 },
  notes: { color: Theme.Colors.textSecondary, marginTop: 6 },
  meta: { marginLeft: 12, alignItems: 'flex-end' },
  date: { color: Theme.Colors.textSecondary, fontSize: 12 },
});
