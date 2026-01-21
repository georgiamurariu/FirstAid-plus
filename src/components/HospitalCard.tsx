import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme, { Spacing } from './theme';

type Props = { name: string; address?: string; distance?: string; onPress?: () => void };

export default function HospitalCard({ name, address, distance, onPress }: Props) {
  return (
    <AnimatedPressable style={styles.card} onPress={onPress}>
      <View style={styles.left}>
        <View style={styles.iconWrap}>
          <Ionicons name="medkit-outline" size={20} color={Theme.Colors.primary} />
        </View>
        <View style={styles.texts}>
          <Text numberOfLines={1} style={styles.name}>{name}</Text>
          {address ? <Text numberOfLines={1} style={styles.address}>{address}</Text> : null}
        </View>
      </View>
      <View style={styles.right}>
        {distance ? <Text style={styles.distance}>{distance}</Text> : null}
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.lg,
    padding: Spacing.base,
    marginVertical: Spacing.small / 2,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    ...Theme.Shadows.card,
  },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconWrap: { width: 44, height: 44, borderRadius: 12, backgroundColor: Theme.Colors.surface, alignItems: 'center', justifyContent: 'center', marginRight: 12, borderWidth: 1, borderColor: Theme.Colors.border },
  texts: { flex: 1 },
  name: { color: Theme.Colors.textPrimary, fontWeight: '800', fontSize: 16 },
  address: { color: Theme.Colors.textSecondary, fontSize: 13, marginTop: 4 },
  right: { marginLeft: 12 },
  distance: { color: Theme.Colors.textSecondary, fontSize: 12 },
});
