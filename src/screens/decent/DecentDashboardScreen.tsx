import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DecentBackground } from '../../components/decent/DecentBackground';
import { DecentButton } from '../../components/decent/DecentButton';
import { DecentCard } from '../../components/decent/DecentCard';
import { decentTheme } from '../../theme/decentTheme';

const matchTags = ['Same city', 'Same campus', 'Coffee-first', 'Anonymous'];

const coffeeSpots = [
  { name: 'Velvet Brew', time: 'Today • 6:30 PM', distance: '1.2 mi' },
  { name: 'Pink Bean', time: 'Tomorrow • 5:15 PM', distance: '0.8 mi' },
  { name: 'Midnight Roast', time: 'Fri • 7:00 PM', distance: '2.3 mi' },
];

export const DecentDashboardScreen = () => {
  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.brand}>Celestral</Text>
              <Text style={styles.welcome}>Anonymous match for you</Text>
            </View>
            <View style={styles.headerIcons}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="shield-lock-outline" size={16} color={decentTheme.colors.text} />
              </View>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="chat-processing-outline" size={16} color={decentTheme.colors.text} />
              </View>
            </View>
          </View>

          <DecentCard style={styles.matchCard}>
            <View style={styles.matchHeaderRow}>
              <View style={styles.matchPill}>
                <Text style={styles.matchPillText}>Today’s blind match</Text>
              </View>
              <MaterialCommunityIcons name="dots-horizontal" size={18} color={decentTheme.colors.textMuted} />
            </View>

            <View style={styles.matchIdentityRow}>
              <View style={styles.matchAvatar}>
                <Text style={styles.matchAvatarText}>A</Text>
              </View>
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
              <DecentButton
                title="Wave"
                style={styles.actionButton}
                onPress={() => {}}
                icon={<MaterialCommunityIcons name="hand-wave-outline" size={18} color={decentTheme.colors.text} />}
              />
              <DecentButton
                title="Skip"
                variant="outline"
                style={styles.actionButton}
                onPress={() => {}}
                icon={<MaterialCommunityIcons name="close" size={18} color={decentTheme.colors.text} />}
              />
            </View>
          </DecentCard>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Pick a coffee spot</Text>
            <Text style={styles.sectionLink}>Suggest new</Text>
          </View>

          <View style={styles.spotList}>
            {coffeeSpots.map((spot) => (
              <DecentCard key={spot.name} style={styles.spotCard}>
                <View style={styles.spotHeader}>
                  <Text style={styles.spotName}>{spot.name}</Text>
                  <View style={styles.spotBadge}>
                    <Text style={styles.spotBadgeText}>{spot.distance}</Text>
                  </View>
                </View>
                <Text style={styles.spotTime}>{spot.time}</Text>
              </DecentCard>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: decentTheme.colors.black },
  safeArea: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 120, gap: 16 },

  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { color: decentTheme.colors.text, fontWeight: '900', fontSize: 18 },
  welcome: { color: decentTheme.colors.textMuted, fontSize: 11 },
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

  matchCard: { gap: 12 },
  matchHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  matchPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.45)',
    backgroundColor: decentTheme.colors.pinkMuted,
  },
  matchPillText: { color: decentTheme.colors.text, fontSize: 11, fontWeight: '900', letterSpacing: 0.2 },
  matchIdentityRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  matchAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.55)',
    backgroundColor: decentTheme.colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchAvatarText: { color: decentTheme.colors.text, fontSize: 16, fontWeight: '900' },
  matchIdentityText: { flex: 1 },
  matchName: { color: decentTheme.colors.text, fontSize: 18, fontWeight: '900' },
  matchMeta: { color: decentTheme.colors.textMuted, fontSize: 12, marginTop: 2 },

  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.45)',
    backgroundColor: 'rgba(247, 6, 112, 0.10)',
  },
  tagText: { color: decentTheme.colors.text, fontSize: 10, fontWeight: '700' },

  actionRow: { flexDirection: 'row', gap: 12, marginTop: 2 },
  actionButton: { flex: 1 },

  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: decentTheme.colors.textMuted, fontSize: 12 },
  sectionLink: { color: decentTheme.colors.pink, fontSize: 11, fontWeight: '800' },

  spotList: { gap: 12 },
  spotCard: { gap: 6 },
  spotHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  spotName: { color: decentTheme.colors.text, fontWeight: '800', fontSize: 14 },
  spotBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: decentTheme.colors.border,
    backgroundColor: 'transparent',
  },
  spotBadgeText: { color: decentTheme.colors.textMuted, fontSize: 10, fontWeight: '700' },
  spotTime: { color: decentTheme.colors.textMuted, fontSize: 11 },
});
