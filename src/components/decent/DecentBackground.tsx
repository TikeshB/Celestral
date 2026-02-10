import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { decentTheme } from '../../theme/decentTheme';

export const DecentBackground = ({ style }: { style?: ViewStyle }) => {
  return <View style={[styles.bg, style]} />;
};

const styles = StyleSheet.create({
  bg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: decentTheme.colors.black,
  },
});
