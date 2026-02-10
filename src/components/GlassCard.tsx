import React, { useState } from 'react';
import {
  LayoutChangeEvent,
  StyleSheet,
  View,
  ViewStyle,
  Text,
  TextStyle,
  TouchableOpacity,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { LiquidGlassLayer } from './LiquidGlassLayer';

interface GlassCardProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  gradient?: string[];
  blurAmount?: number;
  borderRadius?: number;
  onPress?: () => void;
  intensity?: 'light' | 'medium' | 'strong';
  liquid?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  gradient = ['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)'],
  blurAmount = 20,
  borderRadius = 24,
  onPress,
  intensity = 'medium',
  liquid = true,
}) => {
  const [size, setSize] = useState({ width: 0, height: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== size.width || height !== size.height) {
      setSize({ width, height });
    }
  };

  const intensityConfig = {
    light: {
      baseOpacity: 0.03,
      highlightColors: ['rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0)'],
      borderColors: {
        top: 'rgba(255, 255, 255, 0.6)',
        left: 'rgba(255, 255, 255, 0.4)',
        right: 'rgba(255, 255, 255, 0.15)',
        bottom: 'rgba(255, 255, 255, 0.1)',
      },
    },
    medium: {
      baseOpacity: 0.06,
      highlightColors: ['rgba(255, 255, 255, 0.5)', 'rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0)'],
      borderColors: {
        top: 'rgba(255, 255, 255, 0.7)',
        left: 'rgba(255, 255, 255, 0.5)',
        right: 'rgba(255, 255, 255, 0.2)',
        bottom: 'rgba(255, 255, 255, 0.15)',
      },
    },
    strong: {
      baseOpacity: 0.1,
      highlightColors: ['rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0)'],
      borderColors: {
        top: 'rgba(255, 255, 255, 0.85)',
        left: 'rgba(255, 255, 255, 0.65)',
        right: 'rgba(255, 255, 255, 0.25)',
        bottom: 'rgba(255, 255, 255, 0.2)',
      },
    },
  };

  const config = intensityConfig[intensity];

  const content = (
    <View style={[styles.container, { borderRadius }, style]} onLayout={onLayout}>
      {liquid ? (
        <View style={[styles.morphLayer, { borderRadius }]} pointerEvents="none">
          {size.width > 0 && size.height > 0 && (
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
          )}
        </View>
      ) : (
        <View
          style={[
            styles.baseLayer,
            { borderRadius, backgroundColor: `rgba(255, 255, 255, ${config.baseOpacity})` },
          ]}
        />
      )}

      {/* Gradient overlay for colored glass */}
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, { borderRadius }]}
      />

      {!liquid && (
        <>
          {/* Top-left highlight - main light source reflection */}
          <LinearGradient
            colors={config.highlightColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.7, y: 0.7 }}
            style={[styles.highlight, { borderRadius }]}
          />

          {/* Secondary highlight for depth */}
          <LinearGradient
            colors={['rgba(192, 228, 233, 0.4)', 'rgba(192, 228, 233, 0.1)', 'rgba(192, 228, 233, 0)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0.5 }}
            style={[styles.secondaryHighlight, { borderRadius }]}
          />

          {/* Complex multi-layer borders */}
          <View style={[styles.borderContainer, { borderRadius }]}>
            <View
              style={[
                styles.borderEdge,
                styles.borderTop,
                {
                  borderTopLeftRadius: borderRadius,
                  borderTopRightRadius: borderRadius,
                  backgroundColor: config.borderColors.top,
                },
              ]}
            />
            <View
              style={[
                styles.borderEdge,
                styles.borderLeft,
                {
                  borderTopLeftRadius: borderRadius,
                  borderBottomLeftRadius: borderRadius,
                  backgroundColor: config.borderColors.left,
                },
              ]}
            />
            <View
              style={[
                styles.borderEdge,
                styles.borderRight,
                {
                  borderTopRightRadius: borderRadius,
                  borderBottomRightRadius: borderRadius,
                  backgroundColor: config.borderColors.right,
                },
              ]}
            />
            <View
              style={[
                styles.borderEdge,
                styles.borderBottom,
                {
                  borderBottomLeftRadius: borderRadius,
                  borderBottomRightRadius: borderRadius,
                  backgroundColor: config.borderColors.bottom,
                },
              ]}
            />
          </View>

          <View style={[styles.innerGlowTop, { borderTopLeftRadius: borderRadius }]} />
          <View
            style={[
              styles.innerShadowBottom,
              { borderBottomLeftRadius: borderRadius, borderBottomRightRadius: borderRadius },
            ]}
          />
        </>
      )}

      {/* Content with proper z-index */}
      <View style={styles.contentContainer}>{children}</View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 15,
  },
  baseLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  morphLayer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  highlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: '40%',
  },
  secondaryHighlight: {
    position: 'absolute',
    top: 1,
    left: 2,
    right: '50%',
    height: '35%',
  },
  borderContainer: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: 'none',
  },
  borderEdge: {
    position: 'absolute',
  },
  borderTop: {
    top: 0,
    left: 0,
    right: 0,
    height: 1.5,
    shadowColor: 'rgba(255, 255, 255, 0.8)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  borderLeft: {
    top: 0,
    left: 0,
    bottom: 0,
    width: 1.5,
    shadowColor: 'rgba(255, 255, 255, 0.6)',
    shadowOffset: { width: 1, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 2,
  },
  borderRight: {
    top: 0,
    right: 0,
    bottom: 0,
    width: 1,
  },
  borderBottom: {
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
  },
  innerGlowTop: {
    position: 'absolute',
    top: 2,
    left: 3,
    width: '40%',
    height: '25%',
    backgroundColor: 'rgba(192, 228, 233, 0.25)',
    shadowColor: 'rgba(192, 228, 233, 0.6)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 1,
  },
  innerShadowBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '15%',
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
  },
  contentContainer: {
    padding: 20,
    zIndex: 10,
  },
});

interface GlassTextProps {
  children: React.ReactNode;
  style?: TextStyle;
  variant?: 'title' | 'subtitle' | 'body';
}

export const GlassText: React.FC<GlassTextProps> = ({
  children,
  style,
  variant = 'body',
}) => {
  const textStyles = [
    textStylesSheet.baseText,
    variant === 'title' && textStylesSheet.titleText,
    variant === 'subtitle' && textStylesSheet.subtitleText,
    style,
  ];

  return <Text style={textStyles}>{children}</Text>;
};

const textStylesSheet = StyleSheet.create({
  baseText: {
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  titleText: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  subtitleText: {
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.95,
    letterSpacing: 0.2,
  },
});
