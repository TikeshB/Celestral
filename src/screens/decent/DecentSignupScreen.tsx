import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DecentBackground } from '../../components/decent/DecentBackground';
import { DecentButton } from '../../components/decent/DecentButton';
import { DecentCard } from '../../components/decent/DecentCard';
import { DecentInput } from '../../components/decent/DecentInput';
import { decentTheme } from '../../theme/decentTheme';

export const DecentSignupScreen = ({ navigation }: { navigation: any }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.title}>Create account</Text>
            <Text style={styles.subtitle}>Demo mode (no backend yet). Continue to onboarding.</Text>

            <DecentCard style={styles.card}>
              <Text style={styles.label}>Email</Text>
              <DecentInput
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="emailAddress"
                autoComplete="email"
                placeholder="you@email.com"
              />

              <Text style={[styles.label, styles.labelTop]}>Password</Text>
              <DecentInput
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry
                textContentType="newPassword"
                autoComplete="new-password"
                placeholder="Create a password"
              />

              <DecentButton title="Continue" onPress={() => navigation.navigate('OnboardingProfile')} style={styles.cta} />
              <DecentButton title="Back to login" variant="outline" onPress={() => navigation.navigate('Auth')} />
            </DecentCard>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: decentTheme.colors.black },
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 44, gap: 10 },
  title: { color: decentTheme.colors.text, fontSize: 26, fontWeight: '900' },
  subtitle: { color: decentTheme.colors.textMuted, fontSize: 12, lineHeight: 18 },
  card: { marginTop: 8, gap: 10 },
  label: { color: decentTheme.colors.textMuted, fontSize: 12, fontWeight: '700' },
  labelTop: { marginTop: 6 },
  cta: { marginTop: 6 },
});
