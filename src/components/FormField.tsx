import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Theme from './theme';

type Props = { label?: string; children?: React.ReactNode };

export default function FormField({ label, children }: Props) {
  return (
    <View style={styles.field}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 16 },
  label: { color: Theme.Colors.primary, fontWeight: '700', marginBottom: 8 },
});
