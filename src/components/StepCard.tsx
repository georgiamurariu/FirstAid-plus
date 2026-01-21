import React from 'react';
import { StyleSheet, Text } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme, { Spacing } from './theme';

type Props = { stepNumber: number; total: number; title: string; text: string };

export default function StepCard({ stepNumber, total, title, text }: Props) {
  return (
    <AnimatedPressable style={styles.card}>
      <Text style={styles.counter}>Step {stepNumber} of {total}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.lg,
    padding: Spacing.base,
    marginVertical: Spacing.small,
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    ...Theme.Shadows.card,
  },
  counter: { color: Theme.Colors.muted, marginBottom: 6, fontSize: 13 },
  title: { color: Theme.Colors.textPrimary, fontWeight: '800', fontSize: 18, marginBottom: 8 },
  text: { color: Theme.Colors.textPrimary, fontSize: 16, lineHeight: 22 },
});
