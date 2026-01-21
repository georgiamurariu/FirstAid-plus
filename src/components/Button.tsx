import React from 'react';
import { StyleSheet, Text, ViewStyle } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme from './theme';

type Props = { title: string; onPress?: () => void; variant?: 'primary' | 'secondary' | 'danger'; style?: ViewStyle; disabled?: boolean };

export default function Button({ title, onPress, variant = 'primary', style, disabled }: Props) {
  const background = variant === 'primary' ? Theme.Colors.primary : variant === 'danger' ? Theme.Colors.danger : Theme.Colors.surface;
  const textColor = variant === 'primary' || variant === 'danger' ? Theme.Colors.textPrimary : Theme.Colors.textPrimary;
  return (
    <AnimatedPressable onPress={onPress} style={[styles.btn, { backgroundColor: background }, style, disabled && styles.disabled]} disabled={disabled}>
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: Theme.Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  text: { fontWeight: '800' },
  disabled: { backgroundColor: Theme.Colors.disabled, opacity: 0.85 },
});
