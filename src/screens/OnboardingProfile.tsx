import React from 'react';
import { StyleSheet, View, Text, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandButton } from '../components/BrandButton';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

export const OnboardingProfile = ({ navigation }: { navigation: any }) => {
  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <AdvancedGlass style={styles.headerCard} borderRadius={26}>
            <Text style={styles.title}>Build your anonymous profile</Text>
            <Text style={styles.subtitle}>Your real name stays hidden until both agree.</Text>
          </AdvancedGlass>

          <AdvancedGlass style={styles.formCard} borderRadius={26}>
            <View style={styles.field}>
              <Text style={styles.label}>Display Name</Text>
              <TextInput
                placeholder="How you want to be seen"
                placeholderTextColor={colors.gray}
                style={styles.input}
                autoCapitalize="words"
                autoCorrect={false}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>About You</Text>
              <TextInput
                placeholder="Short intro (no real names)"
                placeholderTextColor={colors.gray}
                style={[styles.input, styles.multiline]}
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.fieldRow}>
              <View style={[styles.field, styles.fieldHalf]}>
                <Text style={styles.label}>Age</Text>
                <TextInput
                  placeholder="20"
                  placeholderTextColor={colors.gray}
                  style={styles.input}
                  keyboardType="number-pad"
                />
              </View>
              <View style={[styles.field, styles.fieldHalf]}>
                <Text style={styles.label}>School</Text>
                <TextInput
                  placeholder="Campus or college"
                  placeholderTextColor={colors.gray}
                  style={styles.input}
                />
              </View>
            </View>
          </AdvancedGlass>

          <BrandButton
            title="Next: Interests"
            onPress={() => navigation.navigate('OnboardingInterests')}
            style={styles.primaryCta}
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 56, gap: 16 },
  headerCard: { gap: 8 },
  title: { color: colors.white, fontSize: 22, fontWeight: '800' },
  subtitle: { color: colors.softWhite, fontSize: 12 },
  formCard: { gap: 14 },
  field: { gap: 6 },
  fieldRow: { flexDirection: 'row', gap: 10 },
  fieldHalf: { flex: 1 },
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
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  primaryCta: {
    marginTop: 2,
  },
});
