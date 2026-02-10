import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

const chats = [
  { name: 'A. (City Center)', last: 'Coffee at 6:30 PM?', time: '2m' },
  { name: 'M. (Campus North)', last: 'I like quiet cafés', time: '15m' },
  { name: 'R. (Downtown)', last: 'Friday works for me', time: '1h' },
];

const datePlans = [
  { label: 'Location', value: 'Pink Bean Café' },
  { label: 'Time', value: 'Today • 6:30 PM' },
  { label: 'Safety', value: 'Live check-in enabled' },
];

export const ChatsScreen = () => {
  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Chats</Text>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="bell-outline" size={16} color={colors.white} />
            </View>
          </View>

          <AdvancedGlass style={styles.planCard} borderRadius={24}>
            <Text style={styles.planTitle}>Plan a coffee date</Text>
            <Text style={styles.planSubtitle}>Set the place and time together</Text>
            <View style={styles.planList}>
              {datePlans.map((item) => (
                <View key={item.label} style={styles.planRow}>
                  <Text style={styles.planLabel}>{item.label}</Text>
                  <Text style={styles.planValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          </AdvancedGlass>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Recent chats</Text>
            <Text style={styles.sectionLink}>View all</Text>
          </View>

          <View style={styles.chatList}>
            {chats.map((chat) => (
              <AdvancedGlass key={chat.name} style={styles.chatCard} borderRadius={22}>
                <View style={styles.chatRow}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{chat.name[0]}</Text>
                  </View>
                  <View style={styles.chatBody}>
                    <Text style={styles.chatName}>{chat.name}</Text>
                    <Text style={styles.chatLast}>{chat.last}</Text>
                  </View>
                  <Text style={styles.chatTime}>{chat.time}</Text>
                </View>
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
  headerTitle: { color: colors.white, fontSize: 18, fontWeight: '800' },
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
  planCard: { gap: 8 },
  planTitle: { color: colors.white, fontSize: 16, fontWeight: '700' },
  planSubtitle: { color: colors.softWhite, fontSize: 12 },
  planList: { marginTop: 6, gap: 6 },
  planRow: { flexDirection: 'row', justifyContent: 'space-between' },
  planLabel: { color: colors.gray, fontSize: 11 },
  planValue: { color: colors.white, fontSize: 12, fontWeight: '600' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: colors.softWhite, fontSize: 12 },
  sectionLink: { color: colors.lightPink, fontSize: 11 },
  chatList: { gap: 12 },
  chatCard: { paddingVertical: 14 },
  chatRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.white, fontSize: 14, fontWeight: '700' },
  chatBody: { flex: 1 },
  chatName: { color: colors.white, fontWeight: '700' },
  chatLast: { color: colors.gray, fontSize: 11, marginTop: 4 },
  chatTime: { color: colors.gray, fontSize: 10 },
});
