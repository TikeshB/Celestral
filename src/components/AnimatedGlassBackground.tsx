import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Dimensions, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

export const AnimatedGlassBackground = () => {
  // Multiple floating animations for different orbs
  const float1 = useRef(new Animated.Value(0)).current;
  const float2 = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Smoother, slower animations for professional feel
    Animated.loop(
      Animated.sequence([
        Animated.timing(float1, {
          toValue: 1,
          duration: 15000,
          useNativeDriver: true,
        }),
        Animated.timing(float1, {
          toValue: 0,
          duration: 15000,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(float2, {
          toValue: 1,
          duration: 20000,
          useNativeDriver: true,
        }),
        Animated.timing(float2, {
          toValue: 0,
          duration: 20000,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Very subtle rotation
    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 40000,
        useNativeDriver: true,
      }),
    ).start();
  }, [float1, float2, rotate]);

  // Interpolations
  const translateX1 = float1.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 20],
  });

  const translateY1 = float1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -30],
  });

  const translateX2 = float2.interpolate({
    inputRange: [0, 1],
    outputRange: [20, -20],
  });

  const translateY2 = float2.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 40],
  });

  return (
    <View style={styles.container} pointerEvents="none">
      {/* Deep, professional base gradient */}
      <LinearGradient
        colors={['#050008', '#12000F', '#1A0013', '#09000C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />

      {/* Top Left - Pink Glow */}
      <Animated.View
        style={[
          styles.orb,
          styles.orbLarge,
          {
            transform: [
              { translateX: translateX1 },
              { translateY: translateY1 },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(247, 6, 112, 0.25)', 'rgba(247, 6, 112, 0)']}
          style={styles.orbGradient}
        />
      </Animated.View>

      {/* Bottom Right - Deep Pink Glow */}
      <Animated.View
        style={[
          styles.orb,
          styles.orbMedium,
          {
            transform: [
              { translateX: translateX2 },
              { translateY: translateY2 },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(255, 26, 133, 0.22)', 'rgba(255, 26, 133, 0)']}
          style={styles.orbGradient}
        />
      </Animated.View>

      {/* Noise Texture Overlay for realism */}
      <View style={styles.noiseOverlay} />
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
  orb: {
    position: 'absolute',
    borderRadius: 9999,
  },
  orbGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 9999,
  },
  orbLarge: {
    width: 600,
    height: 600,
    top: -200,
    left: -150,
    opacity: 0.8,
  },
  orbMedium: {
    width: 500,
    height: 500,
    bottom: -150,
    right: -100,
    opacity: 0.7,
  },
  noiseOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.015)',
    zIndex: 10,
  },
});
