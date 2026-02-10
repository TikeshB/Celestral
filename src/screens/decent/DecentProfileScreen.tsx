import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DecentBackground } from '../../components/decent/DecentBackground';
import { DecentCard } from '../../components/decent/DecentCard';
import { decentTheme } from '../../theme/decentTheme';

export const DecentProfileScreen = () => {
  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>My Profile</Text>
            <View style={styles.headerIcons}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="shield-lock-outline" size={16} color={decentTheme.colors.text} />
              </View>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="cog-outline" size={16} color={decentTheme.colors.text} />
              </View>
            </View>
          </View>

          <DecentCard style={styles.profileCard}>
            <View style={styles.avatarLarge} />
            <Text style={styles.profileName}>Celestral Member • 20</Text>
            <Text style={styles.profileBadge}>Anonymous until you both agree</Text>

            <View style={styles.progressRow}>
              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>
              <Text style={styles.progressText}>Profile 65% complete</Text>
            </View>
          </DecentCard>

          <DecentCard style={styles.tierCard}>
            <View style={styles.tierHeader}>
              <Text style={styles.tierTitle}>Celestral Privacy</Text>
              <Text style={styles.tierBadge}>Shield</Text>
            </View>
            <Text style={styles.tierText}>Identity hidden • Secure chat • Coffee-only meetups</Text>
            <Text style={styles.tierLink}>Review privacy controls →</Text>
          </DecentCard>

          <DecentCard style={styles.actionCard}>
            <View style={styles.actionRow}>
              <Text style={styles.actionTitle}>Safety Check-in</Text>
              <MaterialCommunityIcons name="check" size={18} color={decentTheme.colors.pink} />
            </View>
            <Text style={styles.actionSub}>Share your live location only during dates</Text>
          </DecentCard>

          <DecentCard style={styles.actionCard}>
            <View style={styles.actionRow}>
              <Text style={styles.actionTitle}>Verification</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color={decentTheme.colors.pink} />
            </View>
            <Text style={styles.actionSub}>Verify campus email for priority matches</Text>
          </DecentCard>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: decentTheme.colors.black },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 120, gap: 14 },

  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: decentTheme.colors.text, fontSize: 18, fontWeight: '900' },
  headerIcons: { flexDirection: 'row', gap: 10 },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: decentTheme.colors.border,
    backgroundColor: decentTheme.colors.blackElevated,
  },

  profileCard: { alignItems: 'center', gap: 8 },
  avatarLarge: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 2,
    borderColor: decentTheme.colors.pink,
    backgroundColor: decentTheme.colors.black,
  },
  profileName: { color: decentTheme.colors.text, fontSize: 16, fontWeight: '900' },
  profileBadge: { color: decentTheme.colors.pink, fontSize: 11, fontWeight: '700' },

  progressRow: { width: '100%', gap: 6 },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: decentTheme.colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    width: '50%',
    height: '100%',
    backgroundColor: decentTheme.colors.pink,
  },
  progressText: { color: decentTheme.colors.textMuted, fontSize: 11 },

  tierCard: { gap: 8 },
  tierHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tierTitle: { color: decentTheme.colors.text, fontSize: 16, fontWeight: '900' },
  tierBadge: {
    color: decentTheme.colors.text,
    fontSize: 11,
    fontWeight: '900',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: decentTheme.colors.pinkMuted,
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.45)',
  },
  tierText: { color: decentTheme.colors.textMuted, fontSize: 12 },
  tierLink: { color: decentTheme.colors.pink, fontSize: 11, fontWeight: '800' },

  actionCard: { gap: 6 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actionTitle: { color: decentTheme.colors.text, fontWeight: '900' },
  actionSub: { color: decentTheme.colors.textMuted, fontSize: 11 },
});
