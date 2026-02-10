import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DecentBackground } from '../../components/decent/DecentBackground';
import { DecentButton } from '../../components/decent/DecentButton';
import { DecentCard } from '../../components/decent/DecentCard';
import { DecentInput } from '../../components/decent/DecentInput';
import { decentTheme } from '../../theme/decentTheme';

const experienceOptions = ['Travel', 'Volunteering', 'Startups', 'Sports', 'Culture', 'Faith', 'Family'];

export const DecentOnboardingLifestyle = ({ navigation }: { navigation: any }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (value: string) => {
    setSelected((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Experiences & city</Text>
          <Text style={styles.subtitle}>Used only to suggest safer, closer coffee meetups.</Text>

          <DecentCard style={styles.card}>
            <Text style={styles.label}>Preferred city</Text>
            <DecentInput placeholder="Where do you want to date?" />

            <Text style={[styles.label, styles.labelTop]}>Date style</Text>
            <DecentInput placeholder="Quiet coffee, bookstore, park" />

            <Text style={[styles.label, styles.labelTop]}>Life experiences</Text>
            <View style={styles.tagsWrap}>
              {experienceOptions.map((item) => {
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

          <DecentButton title="Continue" onPress={() => navigation.navigate('Main')} />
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
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4 },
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
