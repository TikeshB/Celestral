import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DecentBackground } from '../../components/decent/DecentBackground';
import { DecentButton } from '../../components/decent/DecentButton';
import { decentTheme } from '../../theme/decentTheme';

export const DecentLandingScreen = ({ navigation }: { navigation: any }) => {
  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.content}>
          <View style={styles.brandRow}>
            <MaterialCommunityIcons name="star-four-points" size={18} color={decentTheme.colors.pink} />
            <Text style={styles.brand}>Celestral</Text>
          </View>

          <Text style={styles.title}>Anonymous blind dating</Text>
          <Text style={styles.subtitle}>Match in your city, chat privately, then plan a coffee date.</Text>

          <View style={styles.actions}>
            <DecentButton title="Log in" onPress={() => navigation.navigate('Auth')} />
            <DecentButton title="Create account" variant="outline" onPress={() => navigation.navigate('Signup')} />
          </View>

          <Text style={styles.footer}>Dark pink + black • No glass • No live background</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: decentTheme.colors.black },
  safeArea: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 24, justifyContent: 'center', gap: 14 },
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 },
  brand: { color: decentTheme.colors.text, fontSize: 18, fontWeight: '900', letterSpacing: 0.2 },
  title: { color: decentTheme.colors.text, fontSize: 28, fontWeight: '900', letterSpacing: 0.2, textAlign: 'center' },
  subtitle: { color: decentTheme.colors.textMuted, fontSize: 12, lineHeight: 18, textAlign: 'center', paddingHorizontal: 12 },
  actions: { marginTop: 8, gap: 10 },
  footer: { marginTop: 10, color: decentTheme.colors.textFaint, fontSize: 11, textAlign: 'center' },
});
