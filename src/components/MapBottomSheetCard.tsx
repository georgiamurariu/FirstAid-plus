import React from 'react';
import { StyleSheet, Text } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme from './theme';

type Props = { name: string; address?: string; distance?: string };

export default function MapBottomSheetCard({ name, address, distance }: Props) {
  return (
    <AnimatedPressable style={styles.sheet}>
      <AnimatedPressable style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>{name}</Text>
        {distance ? <Text style={styles.distance}>{distance}</Text> : null}
      </AnimatedPressable>
      {address ? <Text style={styles.address} numberOfLines={2}>{address}</Text> : null}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.lg,
    padding: 16,
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    ...Theme.Shadows.card,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { color: Theme.Colors.textPrimary, fontWeight: '800', fontSize: 16 },
  distance: { color: Theme.Colors.textSecondary, fontSize: 12 },
  address: { color: Theme.Colors.textSecondary, fontSize: 13 },
});
