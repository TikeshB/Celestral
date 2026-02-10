import React from 'react';
import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../theme/colors';

export const GlassBackground = () => {
  return (
    <View style={styles.container} pointerEvents="none">
      <LinearGradient
        colors={[colors.black, colors.blackSecondary, colors.black]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />

      <View style={[styles.glow, styles.glowLarge]} />
      <View style={[styles.glow, styles.glowSmall]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  glow: {
    position: 'absolute',
    backgroundColor: colors.pink,
    opacity: 0.3,
    borderRadius: 9999,
  },
  glowLarge: {
    width: 320,
    height: 320,
    top: 40,
    left: -60,
    shadowColor: colors.pink,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.6,
    shadowRadius: 60,
    elevation: 20,
  },
  glowSmall: {
    width: 180,
    height: 180,
    bottom: 120,
    right: -40,
    shadowColor: colors.lightPink,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.6,
    shadowRadius: 60,
    elevation: 20,
    backgroundColor: colors.lightPink,
    opacity: 0.2,
  },
});
