import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme, { Spacing } from './theme';

type Props = {
  title: string;
  selected?: boolean;
  onPress?: () => void;
  children?: React.ReactNode;
};

export default function ChoiceCard({ title, selected, onPress }: Props) {
  return (
    <AnimatedPressable onPress={onPress} style={[styles.card, selected && styles.selected]}>
      <View style={styles.inner}>
        <Text numberOfLines={3} style={styles.title}>
          {title}
        </Text>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.lg,
    padding: Spacing.base,
    minHeight: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    borderLeftWidth: 6,
    borderLeftColor: Theme.Colors.primary,
    ...Theme.Shadows.card,
    elevation: 6,
    minWidth: 140,
  },
  inner: { width: '100%', alignItems: 'center' },
  title: { color: Theme.Colors.textPrimary, fontWeight: '800', fontSize: 16, textAlign: 'center' },
  selected: {
    borderColor: Theme.Colors.primary,
    borderLeftColor: Theme.Colors.primaryDark,
  },
});
