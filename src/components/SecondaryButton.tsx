import React from 'react';
import { StyleSheet, Text } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme from './theme';

export default function SecondaryButton({ title, onPress, style, disabled }: any) {
  return (
    <AnimatedPressable style={[styles.btn, style, disabled && styles.disabled]} onPress={onPress} disabled={disabled}>
      <Text style={[styles.text]}>{title}</Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    borderRadius: Theme.Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    backgroundColor: Theme.Colors.surface,
  },
  text: { color: Theme.Colors.textPrimary, fontWeight: '700' },
  disabled: { opacity: 0.5 },
});
