import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AnimatedPressable from './AnimatedPressable';
import Theme, { Spacing } from './theme';

export default function ListItem({ title, subtitle, onPress }: any) {
  return (
    <AnimatedPressable style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.Colors.card,
    padding: Spacing.base,
    borderRadius: Theme.Radii.sm,
    marginVertical: Spacing.tiny / 2,
    ...Theme.Shadows.card,
  },
  content: {},
  title: { fontWeight: '800', color: Theme.Colors.textPrimary },
  subtitle: { color: Theme.Colors.textSecondary, marginTop: 6 },
});
