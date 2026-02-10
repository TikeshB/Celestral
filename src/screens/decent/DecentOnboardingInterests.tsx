import React, { useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DecentBackground } from '../../components/decent/DecentBackground';
import { DecentButton } from '../../components/decent/DecentButton';
import { DecentCard } from '../../components/decent/DecentCard';
import { decentTheme } from '../../theme/decentTheme';

const interestOptions = ['Coffee', 'Books', 'Music', 'Movies', 'Fitness', 'Gaming', 'Art', 'Travel', 'Food', 'Nature'];

export const DecentOnboardingInterests = ({ navigation }: { navigation: any }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const subtitle = useMemo(
    () => (selected.length ? `${selected.length} selected` : 'Pick a few to improve matches'),
    [selected.length],
  );

  const toggle = (value: string) => {
    setSelected((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Your interests</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>

          <DecentCard style={styles.card}>
            <View style={styles.tagsWrap}>
              {interestOptions.map((item) => {
                const isActive = selected.includes(item);
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => toggle(item)}
                    activeOpacity={0.85}
                    style={[styles.tag, isActive && styles.tagActive]}
                  >
                    <Text style={[styles.tagText, isActive && styles.tagTextActive]}>{item}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </DecentCard>

          <DecentButton title="Next: Experiences" onPress={() => navigation.navigate('OnboardingLifestyle')} />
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
  card: { marginTop: 8 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: decentTheme.colors.border,
    backgroundColor: 'transparent',
  },
  tagActive: { borderColor: 'rgba(247, 6, 112, 0.50)', backgroundColor: decentTheme.colors.pinkMuted },
  tagText: { color: decentTheme.colors.textMuted, fontSize: 12, fontWeight: '700' },
  tagTextActive: { color: decentTheme.colors.text },
});
