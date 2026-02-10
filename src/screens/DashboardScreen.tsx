import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { GlassButton } from '../components/GlassButton';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

const matchTags = ['Same city', 'Same campus', 'Coffee-first', 'Anonymous'];

const coffeeSpots = [
  { name: 'Velvet Brew', time: 'Today • 6:30 PM', distance: '1.2 mi' },
  { name: 'Pink Bean', time: 'Tomorrow • 5:15 PM', distance: '0.8 mi' },
  { name: 'Midnight Roast', time: 'Fri • 7:00 PM', distance: '2.3 mi' },
];

export const DashboardScreen = () => {
  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.brand}>Celestral</Text>
              <Text style={styles.welcome}>Anonymous match for you</Text>
            </View>
            <View style={styles.headerIcons}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="shield-lock-outline" size={16} color={colors.white} />
              </View>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="chat-processing-outline" size={16} color={colors.white} />
              </View>
            </View>
          </View>

          <AdvancedGlass style={styles.matchCard} borderRadius={26}>
            <View style={styles.matchGlow} pointerEvents="none">
              <LinearGradient
                colors={['rgba(247, 6, 112, 0.22)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
            </View>

            <View style={styles.matchHeaderRow}>
              <View style={styles.matchPill}>
                <Text style={styles.matchPillText}>Today’s blind match</Text>
              </View>
              <MaterialCommunityIcons name="dots-horizontal" size={18} color={colors.softWhite} />
            </View>

            <View style={styles.matchIdentityRow}>
              <LinearGradient
                colors={['rgba(255, 26, 133, 0.35)', 'rgba(247, 6, 112, 0.12)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.matchAvatar}
              >
                <Text style={styles.matchAvatarText}>A</Text>
              </LinearGradient>
              <View style={styles.matchIdentityText}>
                <Text style={styles.matchName}>A. • 20</Text>
                <Text style={styles.matchMeta}>City Center • Campus North</Text>
              </View>
            </View>

            <View style={styles.tagRow}>
              {matchTags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>

            <View style={styles.actionRow}>
              <GlassButton
                title="Wave"
                variant="pink"
                compact
                style={styles.actionButton}
                icon={<MaterialCommunityIcons name="hand-wave-outline" size={18} color={colors.white} />}
              />
              <GlassButton
                title="Skip"
                variant="outline"
                compact
                style={styles.actionButton}
                icon={<MaterialCommunityIcons name="close" size={18} color={colors.white} />}
              />
            </View>
          </AdvancedGlass>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Pick a coffee spot</Text>
            <Text style={styles.sectionLink}>Suggest new</Text>
          </View>

          <View style={styles.spotList}>
            {coffeeSpots.map((spot) => (
              <AdvancedGlass key={spot.name} style={styles.spotCard} borderRadius={22}>
                <View style={styles.spotHeader}>
                  <Text style={styles.spotName}>{spot.name}</Text>
                  <View style={styles.spotBadge}>
                    <Text style={styles.spotBadgeText}>{spot.distance}</Text>
                  </View>
                </View>
                <Text style={styles.spotTime}>{spot.time}</Text>
              </AdvancedGlass>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 120, gap: 16 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { color: colors.white, fontWeight: '800', fontSize: 18 },
  welcome: { color: colors.gray, fontSize: 11 },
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
  matchCard: { gap: 12, overflow: 'hidden' },
  matchGlow: {
    ...StyleSheet.absoluteFillObject,
    opacity: 1,
    borderRadius: 22,
  },
  matchHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  matchPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.35)',
    backgroundColor: 'rgba(247, 6, 112, 0.10)',
  },
  matchPillText: { color: colors.lightPink, fontSize: 11, fontWeight: '800', letterSpacing: 0.2 },
  matchIdentityRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  matchAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchAvatarText: { color: colors.white, fontSize: 16, fontWeight: '900' },
  matchIdentityText: { flex: 1 },
  matchName: { color: colors.white, fontSize: 18, fontWeight: '900' },
  matchMeta: { color: colors.softWhite, fontSize: 12, marginTop: 2 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.4)',
    backgroundColor: 'rgba(247, 6, 112, 0.12)',
  },
  tagText: { color: colors.white, fontSize: 10, fontWeight: '600' },
  actionRow: { flexDirection: 'row', gap: 12, marginTop: 2 },
  actionButton: { flex: 1 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: colors.softWhite, fontSize: 12 },
  sectionLink: { color: colors.lightPink, fontSize: 11 },
  spotList: { gap: 12 },
  spotCard: { gap: 6 },
  spotHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  spotName: { color: colors.white, fontWeight: '700', fontSize: 14 },
  spotBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  spotBadgeText: { color: colors.softWhite, fontSize: 10 },
  spotTime: { color: colors.gray, fontSize: 11 },
});
