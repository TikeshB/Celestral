import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DecentBackground } from '../components/decent/DecentBackground';
import { DecentButton } from '../components/decent/DecentButton';
import { DecentCard } from '../components/decent/DecentCard';
import { decentTheme } from '../theme/decentTheme';

export const ThemeSelectScreen = ({ navigation }: { navigation: any }) => {
  const goGlass = () =>
    navigation.reset({
      index: 0,
      routes: [{ name: 'GlassFlow' }],
    });

  const goDecent = () =>
    navigation.reset({
      index: 0,
      routes: [{ name: 'DecentFlow' }],
    });

  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.content}>
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <MaterialCommunityIcons name="star-four-points" size={18} color={decentTheme.colors.pink} />
            </View>
            <Text style={styles.brand}>Celestral</Text>
          </View>

          <Text style={styles.title}>Choose your style</Text>
          <Text style={styles.subtitle}>You can switch any time by restarting the app.</Text>

          <DecentCard style={styles.card}>
            <View style={styles.optionRow}>
              <Text style={styles.optionTitle}>Decent</Text>
              <Text style={styles.optionMeta}>Clean • Instagram-like • No glass</Text>
            </View>
            <DecentButton title="Enter Decent Theme" onPress={goDecent} />
          </DecentCard>

          <DecentCard style={styles.card}>
            <View style={styles.optionRow}>
              <Text style={styles.optionTitle}>Glass</Text>
              <Text style={styles.optionMeta}>Animated background • Glass UI</Text>
            </View>
            <DecentButton title="Enter Glass Theme" variant="outline" onPress={goGlass} />
          </DecentCard>

          <Text style={styles.footer}>Dark pink + black only.</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: decentTheme.colors.black },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 18, gap: 14 },
  brandRow: { alignItems: 'center', gap: 10 },
  brandIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: decentTheme.colors.border,
    backgroundColor: decentTheme.colors.blackElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: { color: decentTheme.colors.text, fontSize: 18, fontWeight: '900', letterSpacing: 0.2 },
  title: { color: decentTheme.colors.text, fontSize: 26, fontWeight: '900', marginTop: 8 },
  subtitle: { color: decentTheme.colors.textMuted, fontSize: 12, lineHeight: 18 },
  card: { gap: 12 },
  optionRow: { gap: 4 },
  optionTitle: { color: decentTheme.colors.text, fontSize: 16, fontWeight: '900' },
  optionMeta: { color: decentTheme.colors.textMuted, fontSize: 12 },
  footer: { color: decentTheme.colors.textFaint, fontSize: 11, textAlign: 'center', marginTop: 8 },
});
