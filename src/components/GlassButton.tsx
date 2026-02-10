import React, { useState } from 'react';
import {
  LayoutChangeEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { LiquidGlassLayer } from './LiquidGlassLayer';

interface GlassButtonProps {
  title: string;
  onPress?: () => void;
  variant?: 'pink' | 'outline';
  icon?: React.ReactNode;
  style?: ViewStyle;
  compact?: boolean;
}

const colorSchemes = {
  pink: {
    tint: ['rgba(247, 6, 112, 0.26)', 'rgba(247, 6, 112, 0.08)'],
    border: 'rgba(247, 6, 112, 0.35)',
    shadowColor: 'rgba(247, 6, 112, 0.25)',
    text: '#FFFFFF',
  },
  outline: {
    tint: ['rgba(255, 255, 255, 0.06)', 'rgba(255, 255, 255, 0.02)'],
    border: 'rgba(255, 255, 255, 0.18)',
    shadowColor: 'rgba(0, 0, 0, 0.35)',
    text: '#FFFFFF',
  },
};

export const GlassButton: React.FC<GlassButtonProps> = ({
  title,
  onPress,
  variant = 'pink',
  icon,
  style,
  compact = false,
}) => {
  const scheme = colorSchemes[variant];
  const [size, setSize] = useState({ width: 0, height: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== size.width || height !== size.height) {
      setSize({ width, height });
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, compact && styles.containerCompact, style]}
      onLayout={onLayout}
      onPress={onPress}
      activeOpacity={0.7}>

      {/* HTML/SVG liquid glass morph layer */}
      <View style={styles.morphLayer} pointerEvents="none">
        {size.width > 0 && size.height > 0 && (
          <LiquidGlassLayer
            width={size.width}
            height={size.height}
            blur={2}
            scale={26}
            freqX={0.01}
            freqY={0.02}
            octaves={2}
            seed={5}
            tint={'rgba(255, 255, 255, 0.06)'}
          />
        )}
      </View>

      {/* Tint */}
      <LinearGradient
        colors={scheme.tint}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.tintLayer}
      />

      {/* Border */}
      <View style={[styles.border, { borderColor: scheme.border }]} />

      {/* Content */}
      <View style={styles.contentContainer}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <Text style={[styles.text, { color: scheme.text }]}>{title}</Text>
      </View>

      {/* Outer glow */}
      {variant === 'pink' && <View style={[styles.outerGlow, { backgroundColor: scheme.shadowColor }]} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 52,
    borderRadius: 999,
    overflow: 'visible',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 10,
  },
  containerCompact: {
    height: 46,
  },
  morphLayer: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 999,
    overflow: 'hidden',
  },
  tintLayer: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 999,
  },
  border: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 999,
    borderWidth: 1,
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    zIndex: 10,
  },
  iconContainer: {
    marginRight: 8,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    letterSpacing: 0.3,
  },
  outerGlow: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 999,
    opacity: 0.22,
    zIndex: -1,
    transform: [{ scale: 1.04 }],
  },
});
