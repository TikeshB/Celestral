import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandButton } from '../components/BrandButton';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

export const AuthScreen = ({ navigation }: { navigation: any }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <AdvancedGlass
            style={styles.headerCard}
            colorTint={['rgba(247, 6, 112, 0.22)', 'rgba(255, 26, 133, 0.08)']}
            borderRadius={28}>
            <Text style={styles.title}>Welcome to <Text style={styles.accent}>Celestral</Text></Text>
            <Text style={styles.subtitle}>Anonymous-first dating with secure coffee meetups.</Text>
          </AdvancedGlass>

          <AdvancedGlass style={styles.segment} borderRadius={999}>
            <TouchableOpacity
              style={[styles.segmentItem, mode === 'login' && styles.segmentActive]}
              onPress={() => setMode('login')}>
              <Text style={[styles.segmentText, mode === 'login' && styles.segmentTextActive]}>Log In</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.segmentItem, mode === 'signup' && styles.segmentActive]}
              onPress={() => setMode('signup')}>
              <Text style={[styles.segmentText, mode === 'signup' && styles.segmentTextActive]}>Create Account</Text>
            </TouchableOpacity>
          </AdvancedGlass>

          <AdvancedGlass style={styles.formCard} borderRadius={26}>
            <Text style={styles.formTitle}>{mode === 'login' ? 'Log in to continue' : 'Create your account'}</Text>
            <Text style={styles.formSubtitle}>
              {mode === 'login'
                ? 'Your identity stays hidden until both agree.'
                : 'Use a campus email for stronger matches.'}
            </Text>

            {mode === 'signup' && (
              <View style={styles.field}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  placeholder="Enter your full name"
                  placeholderTextColor={colors.gray}
                  style={styles.input}
                  autoCapitalize="words"
                  autoCorrect={false}
                  textContentType="name"
                />
              </View>
            )}

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                placeholder="you@email.com"
                placeholderTextColor={colors.gray}
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                placeholder="••••••••"
                placeholderTextColor={colors.gray}
                style={styles.input}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="password"
              />
            </View>

            <BrandButton
              title={mode === 'signup' ? 'Create Account' : 'Log In'}
              onPress={() =>
                navigation.navigate(mode === 'signup' ? 'OnboardingProfile' : 'Main')
              }
            />
            <TouchableOpacity style={styles.ghost}>
              <Text style={styles.ghostText}>Forgot password?</Text>
            </TouchableOpacity>
          </AdvancedGlass>

          <AdvancedGlass
            style={styles.footer}
            colorTint={['rgba(255, 255, 255, 0.12)', 'rgba(255, 255, 255, 0.05)']}
            borderRadius={18}>
            <Text style={styles.footerText}>We never expose your identity without consent.</Text>
          </AdvancedGlass>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 40, gap: 16 },
  headerCard: { gap: 8 },
  title: { color: colors.white, fontSize: 26, fontWeight: '800' },
  accent: { color: colors.pink },
  subtitle: { color: colors.softWhite, marginTop: 6, fontSize: 12 },
  segment: {
    flexDirection: 'row',
    padding: 6,
    gap: 6,
  },
  segmentItem: { flex: 1, paddingVertical: 10, borderRadius: 999, alignItems: 'center' },
  segmentActive: { backgroundColor: 'rgba(247, 6, 112, 0.2)' },
  segmentText: { color: colors.gray, fontWeight: '600', fontSize: 12 },
  segmentTextActive: { color: colors.white },
  formCard: { gap: 12 },
  formTitle: { color: colors.white, fontSize: 16, fontWeight: '700' },
  formSubtitle: { color: colors.gray, fontSize: 11 },
  field: { gap: 6 },
  label: { color: colors.white, fontSize: 12, fontWeight: '600' },
  input: {
    backgroundColor: 'rgba(10, 10, 10, 0.6)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.white,
  },
  ghost: { marginTop: 10, alignSelf: 'center' },
  ghostText: { color: colors.lightPink, fontSize: 12 },
  footer: { alignItems: 'center' },
  footerText: { color: colors.gray, fontSize: 12, textAlign: 'center' },
});
