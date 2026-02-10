import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

export const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>My Profile</Text>
            <View style={styles.headerIcons}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="shield-lock-outline" size={16} color={colors.white} />
              </View>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="cog-outline" size={16} color={colors.white} />
              </View>
            </View>
          </View>

          <AdvancedGlass style={styles.profileCard} borderRadius={24}>
            <View style={styles.avatarLarge} />
            <Text style={styles.profileName}>Celestral Member • 20</Text>
            <Text style={styles.profileBadge}>Anonymous until you both agree</Text>

            <View style={styles.progressRow}>
              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
              </View>
              <Text style={styles.progressText}>Profile 65% complete</Text>
            </View>
          </AdvancedGlass>

          <AdvancedGlass style={styles.tierCard} borderRadius={24}>
            <View style={styles.tierHeader}>
              <Text style={styles.tierTitle}>Celestral Privacy</Text>
              <Text style={styles.tierBadge}>Shield</Text>
            </View>
            <Text style={styles.tierText}>Identity hidden • Secure chat • Coffee-only meetups</Text>
            <Text style={styles.tierLink}>Review privacy controls →</Text>
          </AdvancedGlass>

          <AdvancedGlass style={styles.actionCard} borderRadius={20}>
            <View style={styles.actionRow}>
              <Text style={styles.actionTitle}>Safety Check-in</Text>
              <MaterialCommunityIcons name="check" size={18} color={colors.lightPink} />
            </View>
            <Text style={styles.actionSub}>Share your live location only during dates</Text>
          </AdvancedGlass>

          <AdvancedGlass style={styles.actionCard} borderRadius={20}>
            <View style={styles.actionRow}>
              <Text style={styles.actionTitle}>Verification</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.lightPink} />
            </View>
            <Text style={styles.actionSub}>Verify campus email for priority matches</Text>
          </AdvancedGlass>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 120, gap: 14 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: colors.white, fontSize: 18, fontWeight: '700' },
  headerIcons: { flexDirection: 'row', gap: 10 },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  iconText: { color: colors.white, fontSize: 12 },
  profileCard: { alignItems: 'center', gap: 8 },
  avatarLarge: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 2,
    borderColor: colors.pink,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  profileName: { color: colors.white, fontSize: 16, fontWeight: '700' },
  profileBadge: { color: colors.lightPink, fontSize: 11 },
  progressRow: { width: '100%', gap: 6 },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  progressFill: {
    width: '50%',
    height: '100%',
    backgroundColor: colors.pink,
  },
  progressText: { color: colors.gray, fontSize: 11 },
  tierCard: { gap: 8 },
  tierHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tierTitle: { color: colors.white, fontSize: 16, fontWeight: '700' },
  tierBadge: {
    color: colors.white,
    fontSize: 11,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(247, 6, 112, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.4)',
  },
  tierText: { color: colors.softWhite, fontSize: 12 },
  tierLink: { color: colors.lightPink, fontSize: 11 },
  actionCard: { gap: 6 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actionTitle: { color: colors.white, fontWeight: '600' },
  actionButton: {
    color: colors.white,
    width: 24,
    height: 24,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  actionSub: { color: colors.gray, fontSize: 11 },
});
