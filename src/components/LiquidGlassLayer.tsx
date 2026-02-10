import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import {
  BackdropFilter,
  Blur,
  Canvas,
  DisplacementMap,
  Rect,
  Turbulence,
} from '@shopify/react-native-skia';

export const LiquidGlassLayer = ({
  width,
  height,
  blur = 2,
  scale = 40,
  freqX = 0.01,
  freqY = 0.02,
  octaves = 2,
  seed = 5,
  tint = 'rgba(255, 255, 255, 0.06)',
}: {
  width: number;
  height: number;
  blur?: number;
  scale?: number;
  freqX?: number;
  freqY?: number;
  octaves?: number;
  seed?: number;
  tint?: string;
}) => {
  const filter = useMemo(
    () => (
      <>
        <Blur blur={blur} mode="clamp" />
        <DisplacementMap channelX="r" channelY="g" scale={scale}>
          <Turbulence freqX={freqX} freqY={freqY} octaves={octaves} seed={seed} />
        </DisplacementMap>
      </>
    ),
    [blur, scale, freqX, freqY, octaves, seed],
  );

  return (
    <Canvas style={StyleSheet.absoluteFill}>
      <BackdropFilter filter={filter}>
        <Rect x={0} y={0} width={width} height={height} color={tint} />
      </BackdropFilter>
    </Canvas>
  );
};
