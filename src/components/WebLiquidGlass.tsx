import React, { useMemo } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import WebView from 'react-native-webview';

const makeHtml = ({
  borderRadius,
  blurPx,
  displacementScale,
  baseFrequencyX,
  baseFrequencyY,
  numOctaves,
  seed,
}: {
  borderRadius: number;
  blurPx: number;
  displacementScale: number;
  baseFrequencyX: number;
  baseFrequencyY: number;
  numOctaves: number;
  seed: number;
}) => {
  // Everything is self-contained (no drag code, no external assets).
  // Note: a WebView cannot sample React Native pixels for CSS backdrop-filter.
  // To keep the “liquid glass” look without white/rect artifacts, the distortion texture lives
  // inside the morph layer itself and the WebView stays transparent.
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
    <style>
      html, body {
        height: 100%;
        width: 100%;
        margin: 0;
        padding: 0;
        overflow: hidden;
        background: transparent;
      }

      /* ===== CORE GLASS EFFECT (from your snippet, adapted to fill container) ===== */
      .d-glass-card {
        position: absolute;
        inset: 0;
        overflow: hidden;
        border-radius: ${borderRadius}px;
        height: 100%;
        width: 100%;
        background: transparent;
        isolation: isolate;
      }

      /* Live background *inside* the WebView so backdrop-filter has something real to sample */
      .bg {
        position: absolute;
        inset: -30%;
        z-index: 0;
        background:
          linear-gradient(135deg, rgba(5,0,8,0.96), rgba(18,0,15,0.96), rgba(26,0,19,0.96), rgba(9,0,12,0.96));
        transform: translate3d(0,0,0);
      }

      .bg-orb {
        position: absolute;
        border-radius: 9999px;
        will-change: transform;
        transform: translate3d(0,0,0);
      }

      .orb1 {
        width: 160%;
        height: 160%;
        top: -40%;
        left: -45%;
        opacity: 0.85;
        background: radial-gradient(circle at 30% 30%, rgba(247, 6, 112, 0.28), rgba(247, 6, 112, 0.0) 60%);
        animation: float1 14s ease-in-out infinite alternate;
      }

      .orb2 {
        width: 140%;
        height: 140%;
        bottom: -35%;
        right: -40%;
        opacity: 0.75;
        background: radial-gradient(circle at 70% 70%, rgba(255, 26, 133, 0.24), rgba(255, 26, 133, 0.0) 60%);
        animation: float2 18s ease-in-out infinite alternate;
      }

      .bg-rotate {
        position: absolute;
        inset: 0;
        z-index: 0;
        transform-origin: 50% 50%;
        animation: rotateSlow 40s linear infinite;
        will-change: transform;
      }

      .noise {
        position: absolute;
        inset: 0;
        z-index: 3;
        background: rgba(255, 255, 255, 0.015);
        pointer-events: none;
      }

      @keyframes float1 {
        0% { transform: translate3d(-14px, 2px, 0); }
        100% { transform: translate3d(16px, -18px, 0); }
      }

      @keyframes float2 {
        0% { transform: translate3d(16px, -6px, 0); }
        100% { transform: translate3d(-18px, 18px, 0); }
      }

      @keyframes rotateSlow {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      .d-glass-card-morph {
        position: absolute;
        inset: 0;
        z-index: 1;
        backdrop-filter: blur(${blurPx}px);
        -webkit-backdrop-filter: blur(${blurPx}px);
        filter: url(#liquid-glass);
        border-radius: inherit;
        background: rgba(255, 255, 255, 0.04);
      }

      .d-glass-card-border {
        position: absolute;
        inset: 0;
        z-index: 3;
        box-shadow:
          inset 2px 2px 2px 0 rgba(255, 255, 255, 0.20),
          inset -2px -2px 2px 0 rgba(255, 255, 255, 0.20);
        border-radius: inherit;
        pointer-events: none;
      }

      .d-glass-card-corner {
        position: absolute;
        inset: 0;
        z-index: 2;
        box-shadow: 0 4px 4px rgba(0, 0, 0, 0.15), 0 0 12px rgba(0, 0, 0, 0.08);
        border-radius: inherit;
        pointer-events: none;
      }

      /* Keep top highlight subtle */
      .highlight {
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        height: 55%;
        z-index: 4;
        background: linear-gradient(135deg, rgba(255,255,255,0.20), rgba(255,255,255,0.06), rgba(255,255,255,0.0));
        border-top-left-radius: inherit;
        border-top-right-radius: inherit;
        pointer-events: none;
      }

      /* Inner border line */
      .stroke {
        position: absolute;
        inset: 0;
        z-index: 5;
        border-radius: inherit;
        border: 1px solid rgba(255,255,255,0.16);
        pointer-events: none;
      }
    </style>
  </head>
  <body>
    <div class="d-glass-card liquid-glass">
      <div class="bg">
        <div class="bg-rotate">
          <div class="bg-orb orb1"></div>
          <div class="bg-orb orb2"></div>
        </div>
      </div>
      <div class="d-glass-card-morph"></div>
      <div class="d-glass-card-corner"></div>
      <div class="d-glass-card-border"></div>
      <div class="highlight"></div>
      <div class="stroke"></div>
      <div class="noise"></div>

      <svg style="display:none" xmlns="http://www.w3.org/2000/svg">
        <filter id="liquid-glass">
          <feTurbulence type="fractalNoise" baseFrequency="${baseFrequencyX} ${baseFrequencyY}" numOctaves="${numOctaves}" seed="${seed}" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="${displacementScale}" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </div>
  </body>
</html>`;
};

export const WebLiquidGlass = ({
  style,
  borderRadius = 24,
  blurPx = 2,
  displacementScale = 40,
  baseFrequencyX = 0.01,
  baseFrequencyY = 0.02,
  numOctaves = 2,
  seed = 5,
}: {
  style?: ViewStyle;
  borderRadius?: number;
  blurPx?: number;
  displacementScale?: number;
  baseFrequencyX?: number;
  baseFrequencyY?: number;
  numOctaves?: number;
  seed?: number;
}) => {
  const html = useMemo(
    () =>
      makeHtml({
        borderRadius,
        blurPx,
        displacementScale,
        baseFrequencyX,
        baseFrequencyY,
        numOctaves,
        seed,
      }),
    [borderRadius, blurPx, displacementScale, baseFrequencyX, baseFrequencyY, numOctaves, seed],
  );

  return (
    <View style={[styles.container, { borderRadius }, style]} pointerEvents="none">
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        style={[styles.webView, { borderRadius }]}
        containerStyle={[styles.webViewContainer, { borderRadius }]}
        opaque={false}
        javaScriptEnabled={false}
        domStorageEnabled={false}
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
        androidLayerType="hardware"
        setSupportMultipleWindows={false}
        allowFileAccess={false}
        allowUniversalAccessFromFileURLs={false}
        mixedContentMode="never"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  webViewContainer: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  webView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
