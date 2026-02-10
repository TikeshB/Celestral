import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { BrandButton } from '../components/BrandButton';
import { colors } from '../theme/colors';

export const SignupScreen = ({ navigation }: { navigation: any }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.brandRow}>
              <View style={styles.brandIconWrap}>
                <MaterialCommunityIcons name="star-four-points" size={18} color={colors.lightPink} />
              </View>
              <Text style={styles.brandText}>Celestral</Text>
            </View>

            <Text style={styles.title}>Create account</Text>
            <Text style={styles.subtitle}>Sign up, then add your profile details privately in onboarding.</Text>

            <AdvancedGlass style={styles.card} borderRadius={26}>
              <View style={styles.field}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="you@email.com"
                  placeholderTextColor={colors.gray}
                  style={styles.input}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType="emailAddress"
                  importantForAutofill="yes"
                  autoComplete="email"
                  returnKeyType="next"
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Password</Text>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Create a password"
                  placeholderTextColor={colors.gray}
                  style={styles.input}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType="newPassword"
                  importantForAutofill="yes"
                  autoComplete="new-password"
                  returnKeyType="done"
                />
              </View>

              <BrandButton
                title="Create Account"
                onPress={() => navigation.navigate('OnboardingProfile')}
                style={styles.primaryBtn}
              />

              <TouchableOpacity
                style={styles.linkBtn}
                onPress={() => navigation.navigate('Auth')}
                activeOpacity={0.7}
              >
                <Text style={styles.linkText}>Already have an account? Log in</Text>
              </TouchableOpacity>
            </AdvancedGlass>

            <Text style={styles.footer}>
              Demo mode: account creation isn’t connected yet. We never expose your identity without consent.
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  safeArea: { flex: 1 },
  keyboard: { flex: 1 },
  content: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 44,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 18,
  },
  brandIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  title: {
    color: colors.white,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  subtitle: {
    color: colors.softWhite,
    fontSize: 12,
    marginTop: 6,
    lineHeight: 18,
  },
  card: {
    marginTop: 18,
    padding: 16,
    gap: 12,
  },
  field: { gap: 6 },
  label: { color: colors.white, fontSize: 12, fontWeight: '600' },
  input: {
    backgroundColor: 'rgba(10, 10, 10, 0.62)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 13 : 12,
    color: colors.white,
  },
  primaryBtn: {
    marginTop: 4,
  },
  linkBtn: {
    alignSelf: 'center',
    paddingVertical: 6,
  },
  linkText: {
    color: colors.lightPink,
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    color: colors.gray,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 16,
    paddingHorizontal: 18,
  },
});
