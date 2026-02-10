import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { decentTheme } from '../../theme/decentTheme';

export const DecentCard = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) => {
  return <View style={[styles.card, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: decentTheme.colors.blackElevated,
    borderWidth: 1,
    borderColor: decentTheme.colors.border,
    borderRadius: 16,
    padding: 16,
  },
});
