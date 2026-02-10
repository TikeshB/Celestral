import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DecentBackground } from '../../components/decent/DecentBackground';
import { DecentCard } from '../../components/decent/DecentCard';
import { decentTheme } from '../../theme/decentTheme';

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

export const DecentChatsScreen = () => {
  return (
    <View style={styles.container}>
      <DecentBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Chats</Text>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="bell-outline" size={16} color={decentTheme.colors.text} />
            </View>
          </View>

          <DecentCard style={styles.planCard}>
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
          </DecentCard>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Recent chats</Text>
            <Text style={styles.sectionLink}>View all</Text>
          </View>

          <View style={styles.chatList}>
            {chats.map((chat) => (
              <DecentCard key={chat.name} style={styles.chatCard}>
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
  headerTitle: { color: decentTheme.colors.text, fontSize: 18, fontWeight: '900' },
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

  planCard: { gap: 8 },
  planTitle: { color: decentTheme.colors.text, fontSize: 16, fontWeight: '900' },
  planSubtitle: { color: decentTheme.colors.textMuted, fontSize: 12 },
  planList: { marginTop: 6, gap: 6 },
  planRow: { flexDirection: 'row', justifyContent: 'space-between' },
  planLabel: { color: decentTheme.colors.textMuted, fontSize: 11 },
  planValue: { color: decentTheme.colors.text, fontSize: 12, fontWeight: '800' },

  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: decentTheme.colors.textMuted, fontSize: 12 },
  sectionLink: { color: decentTheme.colors.pink, fontSize: 11, fontWeight: '800' },

  chatList: { gap: 12 },
  chatCard: { paddingVertical: 14 },
  chatRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: decentTheme.colors.black,
    borderWidth: 1,
    borderColor: 'rgba(247, 6, 112, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: decentTheme.colors.text, fontSize: 14, fontWeight: '900' },
  chatBody: { flex: 1 },
  chatName: { color: decentTheme.colors.text, fontWeight: '900' },
  chatLast: { color: decentTheme.colors.textMuted, fontSize: 11, marginTop: 4 },
  chatTime: { color: decentTheme.colors.textMuted, fontSize: 10 },
});
