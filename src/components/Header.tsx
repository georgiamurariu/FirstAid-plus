import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Theme, { Spacing } from './theme';

type Props = { title: string; showBack?: boolean; rightAction?: React.ReactNode };

export default function Header({ title, showBack = true, rightAction }: Props) {
  const navigation: any = useNavigation();
  const canGoBack = typeof navigation.canGoBack === 'function' ? navigation.canGoBack() : false;

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {showBack && canGoBack ? (
          <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()} activeOpacity={0.8}>
            <Ionicons name="chevron-back" size={20} color={Theme.Colors.textPrimary} />
          </TouchableOpacity>
        ) : null}
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.right}>{rightAction || null}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.small,
    backgroundColor: Theme.Colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: { flexDirection: 'row', alignItems: 'center' },
  back: { padding: 8, marginRight: 6 },
  title: { fontSize: 18, fontWeight: '800', color: Theme.Colors.textPrimary },
  right: {},
});
