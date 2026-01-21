import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Theme from './theme';

type Props = { icon?: string; title: string; subtitle?: string };

export default function EmptyState({ icon = 'medkit-outline', title, subtitle }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon as any} size={40} color={Theme.Colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  iconWrap: { width: 88, height: 88, borderRadius: 22, backgroundColor: Theme.Colors.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 16, borderWidth: 1, borderColor: Theme.Colors.border },
  title: { color: Theme.Colors.textPrimary, fontWeight: '800', fontSize: 16, marginBottom: 8 },
  subtitle: { color: Theme.Colors.textSecondary, textAlign: 'center' },
});
