import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, ScrollView, Animated, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { BrandButton } from '../components/BrandButton';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

export const LandingScreen = ({ navigation }: { navigation: any }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <Text style={styles.topTitle}>Celestral</Text>
            <View style={styles.topIcons}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="shield-lock-outline" size={16} color={colors.white} />
              </View>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="sparkles" size={16} color={colors.white} />
              </View>
            </View>
          </View>

          {/* Hero Section */}
          <Animated.View 
            style={[
              styles.heroSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.avatarStack}>
              {/* Left Avatar */}
              <View style={[styles.avatarContainer, styles.avatarLeft]}>
                <LinearGradient
                  colors={['#FF1A85', '#F70670', '#FF78B6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.avatar}
                >
                  <View style={styles.avatarContent}>
                    <Text style={styles.avatarEmoji}>👨</Text>
                  </View>
                </LinearGradient>
              </View>

              {/* Right Avatar */}
              <View style={[styles.avatarContainer, styles.avatarRight]}>
                <LinearGradient
                  colors={['#F70670', '#FF69B4', '#FF1A85']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.avatar}
                >
                  <View style={styles.avatarContent}>
                    <Text style={styles.avatarEmoji}>👩</Text>
                  </View>
                </LinearGradient>
              </View>

              {/* Floating Chips */}
              <View style={[styles.chip, styles.chipTopLeft]}>
                <MaterialCommunityIcons name="incognito" size={14} color={colors.white} />
                <Text style={styles.chipText}>Anonymous</Text>
              </View>

              <View style={[styles.chip, styles.chipTopRight]}>
                <MaterialCommunityIcons name="coffee-outline" size={14} color={colors.white} />
                <Text style={styles.chipText}>Coffee-first</Text>
              </View>

              <View style={[styles.chip, styles.chipBottomLeft]}>
                <MaterialCommunityIcons name="school-outline" size={14} color={colors.white} />
                <Text style={styles.chipText}>Same campus</Text>
              </View>

              <View style={[styles.chip, styles.chipBottomRight]}>
                <MaterialCommunityIcons name="map-marker-outline" size={14} color={colors.white} />
                <Text style={styles.chipText}>Same city</Text>
              </View>
            </View>
          </Animated.View>

          {/* Hero Text */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <Text style={styles.heroTitle}>
              Celestral — Anonymous{"\n"}Blind Dating
            </Text>
            <Text style={styles.heroSubtitle}>
              Match by city and campus, chat privately,{"\n"}then pick a coffee spot together.
            </Text>
          </Animated.View>

          {/* CTA Section */}
          <Animated.View
            style={[
              styles.ctaSection,
              {
                opacity: fadeAnim,
              },
            ]}
          >
            <Text style={styles.ctaHint}>
              Already have an account?{' '}
              <Text style={styles.ctaLink} onPress={() => navigation.navigate('Auth')}>Log in</Text>
            </Text>
            <BrandButton
              title="Get Started"
              onPress={() => navigation.navigate('Auth')}
            />
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
    gap: 24,
  },
  topBar: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  topTitle: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  topIcons: {
    position: 'absolute',
    right: 0,
    flexDirection: 'row',
    gap: 10,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  iconText: {
    color: colors.white,
    fontSize: 14,
  },
  heroSection: {
    marginVertical: 10,
  },
  avatarStack: {
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarContainer: {
    position: 'absolute',
    borderRadius: 100,
    ...Platform.select({
      ios: {
        shadowColor: colors.pink,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  avatarLeft: {
    left: 15,
    top: 15,
  },
  avatarRight: {
    right: 15,
    top: 35,
  },
  avatar: {
    width: 165,
    height: 230,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  avatarContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 80,
  },
  chip: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.4)',
    ...Platform.select({
      ios: {
        shadowColor: colors.pink,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  chipText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  chipTopLeft: {
    left: 0,
    top: 45,
  },
  chipTopRight: {
    right: 0,
    top: 25,
  },
  chipBottomLeft: {
    left: 8,
    bottom: 35,
  },
  chipBottomRight: {
    right: 8,
    bottom: 15,
  },
  heroTitle: {
    color: colors.white,
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 36,
    textAlign: 'center',
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  heroSubtitle: {
    color: colors.softWhite,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    letterSpacing: 0.2,
  },
  ctaSection: {
    gap: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  ctaHint: {
    color: colors.gray,
    fontSize: 12,
    letterSpacing: 0.2,
  },
  ctaLink: {
    color: colors.lightPink,
    fontWeight: '700',
  },
});
