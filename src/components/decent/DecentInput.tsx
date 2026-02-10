import React from 'react';
import { StyleProp, StyleSheet, TextInput, TextInputProps, ViewStyle } from 'react-native';
import { decentTheme } from '../../theme/decentTheme';

export const DecentInput = ({ style, ...props }: TextInputProps & { style?: StyleProp<ViewStyle> }) => {
  return (
    <TextInput
      placeholderTextColor={decentTheme.colors.textFaint}
      {...props}
      style={[styles.input, style]}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    height: 46,
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: decentTheme.colors.border,
    backgroundColor: decentTheme.colors.black,
    color: decentTheme.colors.text,
  },
});
