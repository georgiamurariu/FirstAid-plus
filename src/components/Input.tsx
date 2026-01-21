import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import Theme, { Radii } from './theme';

type Props = TextInputProps & { style?: any };

export default function Input(props: Props) {
  const { style, placeholderTextColor, ...rest } = props;
  return (
    <View style={styles.wrapper}>
      <TextInput
        placeholderTextColor={placeholderTextColor || Theme.Colors.muted}
        style={[styles.input, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  input: {
    backgroundColor: Theme.Colors.surface,
    color: Theme.Colors.textPrimary,
    borderRadius: Radii.md,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    fontSize: 16,
  },
});
