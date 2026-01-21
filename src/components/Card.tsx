import React from 'react';
import { StyleSheet } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme, { Spacing } from './theme';

export default function Card({ children, style, onPress }: any) {
  return (
    <AnimatedPressable style={[styles.card, style]} onPress={onPress}>
      {children}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.md,
    padding: Spacing.base,
    marginVertical: Spacing.small / 2,
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    ...Theme.Shadows.card,
  },
});
