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

export const LoginScreen = ({ navigation }: { navigation: any }) => {
  const [identifier, setIdentifier] = useState('');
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

            <Text style={styles.title}>Log in</Text>
            <Text style={styles.subtitle}>Anonymous-first dating. Your identity stays private until both agree.</Text>

            <AdvancedGlass style={styles.card} borderRadius={26}>
              <View style={styles.field}>
                <Text style={styles.label}>Email or username</Text>
                <TextInput
                  value={identifier}
                  onChangeText={setIdentifier}
                  placeholder="you@email.com"
                  placeholderTextColor={colors.gray}
                  style={styles.input}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType="username"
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
                  placeholder="••••••••"
                  placeholderTextColor={colors.gray}
                  style={styles.input}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType="password"
                  importantForAutofill="yes"
                  autoComplete="password"
                  returnKeyType="done"
                />
              </View>

              <BrandButton
                title="Log In"
                onPress={() => navigation.navigate('Main')}
                style={styles.primaryBtn}
              />

              <TouchableOpacity style={styles.linkBtn} onPress={() => {}} activeOpacity={0.7}>
                <Text style={styles.linkText}>Forgot password?</Text>
              </TouchableOpacity>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <BrandButton
                title="Create new account"
                variant="outline"
                onPress={() => navigation.navigate('Signup')}
              />
            </AdvancedGlass>

            <Text style={styles.footer}>
              Demo mode: auth isn’t connected yet. By continuing, you agree to keep interactions respectful and consent-based.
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
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
    marginBottom: 6,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
  },
  dividerText: {
    color: colors.gray,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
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
