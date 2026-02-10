import React, { useMemo, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { LiquidGlassLayer } from './LiquidGlassLayer';
import { WebLiquidGlass } from './WebLiquidGlass';

interface AdvancedGlassProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'frosted' | 'crystal' | 'liquid';
  liquidEngine?: 'skia' | 'web';
  colorTint?: string[];
  borderRadius?: number;
}

/**
 * Advanced Glass Component - Simulates real glass physics with:
 * - Multi-layer light refraction
 * - Complex specular highlights
 * - Realistic edge lighting
 * - Depth-based shadows
 */
export const AdvancedGlass: React.FC<AdvancedGlassProps> = ({
  children,
  style,
  variant = 'liquid',
  liquidEngine = 'skia',
  colorTint = ['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)'],
  borderRadius = 24,
}) => {
  const isLiquid = variant === 'liquid';
  const [size, setSize] = useState({ width: 0, height: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== size.width || height !== size.height) {
      setSize({ width, height });
    }
  };

  const liquidLayer = useMemo(() => {
    if (liquidEngine === 'web') {
      return (
        <WebLiquidGlass
          borderRadius={borderRadius}
          blurPx={2}
          displacementScale={40}
          baseFrequencyX={0.01}
          baseFrequencyY={0.02}
          numOctaves={2}
          seed={5}
        />
      );
    }

    if (size.width <= 0 || size.height <= 0) {
      return null;
    }

    return (
      <LiquidGlassLayer
        width={size.width}
        height={size.height}
        blur={2}
        scale={40}
        freqX={0.01}
        freqY={0.02}
        octaves={2}
        seed={5}
        tint={'rgba(255, 255, 255, 0.06)'}
      />
    );
  }, [borderRadius, liquidEngine, size.height, size.width]);

  return (
    <View style={[styles.container, { borderRadius }, style]} onLayout={onLayout}>
      {isLiquid ? (
        liquidLayer
      ) : (
        <>
          <View style={[styles.baseGlass, { borderRadius }]}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.03)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
          </View>

          <LinearGradient
            colors={colorTint}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.colorTint, { borderRadius }]}
          />

          <LinearGradient
            colors={[
              'rgba(255, 255, 255, 0.6)',
              'rgba(255, 255, 255, 0.3)',
              'rgba(255, 255, 255, 0.1)',
              'rgba(255, 255, 255, 0)',
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.6, y: 0.6 }}
            style={[
              styles.specularHighlight,
              { borderTopLeftRadius: borderRadius, borderTopRightRadius: borderRadius },
            ]}
          />

          <LinearGradient
            colors={['rgba(255, 200, 220, 0.5)', 'rgba(255, 200, 220, 0.2)', 'rgba(255, 200, 220, 0)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.8, y: 0.4 }}
            style={[styles.ambientReflection, { borderTopLeftRadius: borderRadius }]}
          />

          <View style={[styles.edgeContainer, { borderRadius }]}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.6)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[
                styles.edgeTop,
                { borderTopLeftRadius: borderRadius, borderTopRightRadius: borderRadius },
              ]}
            />

            <LinearGradient
              colors={['rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0.4)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={[
                styles.edgeLeft,
                { borderTopLeftRadius: borderRadius, borderBottomLeftRadius: borderRadius },
              ]}
            />

            <View
              style={[
                styles.edgeRight,
                { borderTopRightRadius: borderRadius, borderBottomRightRadius: borderRadius },
              ]}
            />

            <View
              style={[
                styles.edgeBottom,
                { borderBottomLeftRadius: borderRadius, borderBottomRightRadius: borderRadius },
              ]}
            />
          </View>

          <View style={[styles.innerGlow, { borderRadius }]}>
            <LinearGradient
              colors={['rgba(255, 190, 215, 0.35)', 'rgba(255, 190, 215, 0.15)', 'rgba(255, 190, 215, 0)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0.5 }}
              style={StyleSheet.absoluteFill}
            />
          </View>

          <LinearGradient
            colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.05)', 'rgba(0, 0, 0, 0.08)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={[
              styles.bottomShadow,
              { borderBottomLeftRadius: borderRadius, borderBottomRightRadius: borderRadius },
            ]}
          />

          <View style={[styles.innerBorder, { borderRadius }]} pointerEvents="none" />
          <View style={[styles.microHighlight1, { borderTopLeftRadius: borderRadius }]} />
          <View style={[styles.microHighlight2, { borderRadius: borderRadius / 2 }]} />
        </>
      )}

      {/* Content layer */}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    // Multi-layer shadow for realistic depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 18,
  },
  baseGlass: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  colorTint: {
    ...StyleSheet.absoluteFillObject,
  },
  specularHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  ambientReflection: {
    position: 'absolute',
    top: 2,
    left: 3,
    width: '45%',
    height: '30%',
  },
  edgeContainer: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: 'none',
  },
  edgeTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    shadowColor: 'rgba(255, 255, 255, 0.9)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },
  edgeLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: 1.5,
    shadowColor: 'rgba(255, 255, 255, 0.7)',
    shadowOffset: { width: 1, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  edgeRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  edgeBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  innerGlow: {
    position: 'absolute',
    top: 3,
    left: 4,
    width: '40%',
    height: '35%',
  },
  bottomShadow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '20%',
  },
  microHighlight1: {
    position: 'absolute',
    top: 1,
    left: 2,
    width: '25%',
    height: 3,
    backgroundColor: 'rgba(255, 190, 215, 0.6)',
    shadowColor: 'rgba(255, 190, 215, 0.9)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 1,
  },
  microHighlight2: {
    position: 'absolute',
    top: '8%',
    left: '5%',
    width: 8,
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: 'rgba(255, 255, 255, 0.8)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 1,
  },
  content: {
    padding: 20,
    zIndex: 100,
  },
  innerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
});
