import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandButton } from '../components/BrandButton';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

const experienceOptions = ['Travel', 'Volunteering', 'Startups', 'Sports', 'Culture', 'Faith', 'Family'];

export const OnboardingLifestyle = ({ navigation }: { navigation: any }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (value: string) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <AdvancedGlass style={styles.headerCard} borderRadius={26}>
            <Text style={styles.title}>Life experiences & city</Text>
            <Text style={styles.subtitle}>We use this to suggest safer, closer coffee dates.</Text>
          </AdvancedGlass>

          <AdvancedGlass style={styles.formCard} borderRadius={26}>
            <View style={styles.field}>
              <Text style={styles.label}>Preferred City</Text>
              <TextInput
                placeholder="Where do you want to date?"
                placeholderTextColor={colors.gray}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Date Style</Text>
              <TextInput
                placeholder="Quiet coffee, bookstore, or park"
                placeholderTextColor={colors.gray}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Life Experiences</Text>
              <View style={styles.tagsWrap}>
                {experienceOptions.map((item) => {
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
            </View>
          </AdvancedGlass>

          <BrandButton
            title="Continue to Celestral"
            onPress={() => navigation.navigate('Main')}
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
  field: { gap: 8 },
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
