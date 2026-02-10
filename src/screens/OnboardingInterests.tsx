import React, { useMemo, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandButton } from '../components/BrandButton';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

const interestOptions = [
  'Coffee',
  'Books',
  'Music',
  'Movies',
  'Fitness',
  'Gaming',
  'Art',
  'Travel',
  'Food',
  'Nature',
];

export const OnboardingInterests = ({ navigation }: { navigation: any }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (value: string) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const subtitle = useMemo(
    () => (selected.length ? `${selected.length} selected` : 'Pick a few to improve matches'),
    [selected.length],
  );

  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <AdvancedGlass style={styles.headerCard} borderRadius={26}>
            <Text style={styles.title}>Your interests</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </AdvancedGlass>

          <AdvancedGlass style={styles.interestCard} borderRadius={24}>
            <View style={styles.tagsWrap}>
              {interestOptions.map((item) => {
                const isActive = selected.includes(item);
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => toggle(item)}
                    style={[styles.tag, isActive && styles.tagActive]}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.tagText, isActive && styles.tagTextActive]}>{item}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </AdvancedGlass>

          <BrandButton
            title="Next: Experiences"
            onPress={() => navigation.navigate('OnboardingLifestyle')}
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
  interestCard: { gap: 12 },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  tagActive: {
    borderColor: 'rgba(247, 6, 112, 0.6)',
    backgroundColor: 'rgba(247, 6, 112, 0.18)',
  },
  tagText: {
    color: colors.softWhite,
    fontSize: 12,
    fontWeight: '600',
  },
  tagTextActive: {
    color: colors.white,
  },
  primaryCta: {
    marginTop: 2,
  },
});
