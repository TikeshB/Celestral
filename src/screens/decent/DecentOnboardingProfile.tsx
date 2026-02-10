import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { DecentBackground } from '../../components/decent/DecentBackground';
import { DecentButton } from '../../components/decent/DecentButton';
import { DecentCard } from '../../components/decent/DecentCard';
import { DecentInput } from '../../components/decent/DecentInput';
import { decentTheme } from '../../theme/decentTheme';

export const DecentOnboardingProfile = ({ navigation }: { navigation: any }) => {
  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Build your profile</Text>
          <Text style={styles.subtitle}>Keep it anonymous. No real names.</Text>

          <DecentCard style={styles.card}>
            <Text style={styles.label}>Display name</Text>
            <DecentInput placeholder="How you want to be seen" />

            <Text style={[styles.label, styles.labelTop]}>About</Text>
            <DecentInput placeholder="Short intro" style={styles.multiline} multiline numberOfLines={4} />

            <View style={styles.row}>
              <View style={styles.half}>
                <Text style={styles.label}>Age</Text>
                <DecentInput placeholder="20" keyboardType="number-pad" />
              </View>
              <View style={styles.half}>
                <Text style={styles.label}>School</Text>
                <DecentInput placeholder="Campus" />
              </View>
            </View>
          </DecentCard>

          <DecentButton title="Next: Interests" onPress={() => navigation.navigate('OnboardingInterests')} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: decentTheme.colors.black },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 56, gap: 10 },
  title: { color: decentTheme.colors.text, fontSize: 22, fontWeight: '900' },
  subtitle: { color: decentTheme.colors.textMuted, fontSize: 12, lineHeight: 18 },
  card: { marginTop: 8, gap: 10 },
  label: { color: decentTheme.colors.textMuted, fontSize: 12, fontWeight: '700' },
  labelTop: { marginTop: 6 },
  multiline: { height: 96, paddingTop: 12, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: 10, marginTop: 6 },
  half: { flex: 1, gap: 8 },
});
