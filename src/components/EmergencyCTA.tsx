import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme from './theme';

type Props = { onMap?: () => void; onCall?: () => void };

export default function EmergencyCTA({ onMap, onCall }: Props) {
  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.row}>
        <AnimatedPressable style={[styles.mapBtn]} onPress={onMap}>
          <Text style={styles.mapText}>Map</Text>
        </AnimatedPressable>

        <AnimatedPressable style={[styles.callBtn]} onPress={onCall}>
          <Ionicons name="call" size={16} color={Theme.Colors.textPrimary} style={{ marginRight: 8 }} />
          <Text style={styles.callText}>Call 112</Text>
        </AnimatedPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    zIndex: 30,
  },
  row: { flexDirection: 'row', gap: 16 },
  mapBtn: {
    flex: 0.45,
    backgroundColor: Theme.Colors.surface,
    paddingVertical: 14,
    borderRadius: Theme.Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Theme.Colors.border,
  },
  mapText: { color: Theme.Colors.textPrimary, fontWeight: '700' },
  callBtn: {
    flex: 0.55,
    backgroundColor: Theme.Colors.danger,
    paddingVertical: 14,
    borderRadius: Theme.Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  callText: { color: Theme.Colors.textPrimary, fontWeight: '800' },
});
