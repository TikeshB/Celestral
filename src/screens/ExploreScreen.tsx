import React, { useRef } from 'react';
import { StyleSheet, View, Text, ScrollView, Animated, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AdvancedGlass } from '../components/AdvancedGlass';
import { AnimatedGlassBackground } from '../components/AnimatedGlassBackground';
import { colors } from '../theme/colors';

Dimensions.get('window');

const categories = [
  { 
    id: 1, 
    title: 'Serious Daters', 
    count: '5k', 
    colors: ['#FF1A85', '#D10560'],
    emoji: '💑',
    size: 'large' 
  },
  { 
    id: 2, 
    title: 'Free tonight', 
    count: '15k', 
    colors: ['#FF69B4', '#FF1A85'],
    emoji: '🥂',
    size: 'small'
  },
  { 
    id: 3, 
    title: 'New friend', 
    count: '8k', 
    colors: ['#FF94C7', '#F70670'],
    emoji: '👋',
    size: 'small'
  },
];

export const ExploreScreen = () => {
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <AnimatedGlassBackground />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView 
          contentContainerStyle={styles.content} 
          showsVerticalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false }
          )}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <LinearGradient
                  colors={['#FF1A85', '#F70670']}
                  style={styles.avatarGradient}
                >
                  <Text style={styles.avatarText}>JW</Text>
                </LinearGradient>
                <View style={styles.onlineBadge} />
              </View>
              <View>
                 <Text style={styles.greetingTitle}>Jenny W20</Text>
              </View>
            </View>
            <View style={styles.headerActions}>
              <View style={styles.iconButton}>
                <Text style={styles.icon}>🔔</Text>
              </View>
              <View style={styles.iconButton}>
                <Text style={styles.icon}>💬</Text>
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Welcome to Explor</Text>

          {/* Featured Card */}
          <AdvancedGlass style={styles.featuredCard} borderRadius={24}>
             <LinearGradient
                colors={['rgba(255, 105, 180, 0.2)', 'rgba(0,0,0,0.6)']}
                style={styles.imageOverlay}
              />
            <View style={styles.featuredContent}>
              <View style={styles.featuredImagePlaceholder}>
                <Text style={styles.featuredEmoji}>👫</Text>
              </View>
              <Text style={styles.featuredLabel}>Long-term partner</Text>
            </View>
          </AdvancedGlass>

          {/* Grid Section */}
          <View style={styles.gridSection}>
            <View style={styles.gridHeader}>
              <Text style={styles.gridTitle}>goal- driven dating</Text>
              <Text style={styles.viewAll}>View all</Text>
            </View>

            <View style={styles.gridContainer}>
              {/* Large Left Card */}
              <View style={styles.leftColumn}>
                 <AdvancedGlass style={styles.largeCard} borderRadius={20}>
                    <LinearGradient
                      colors={categories[0].colors}
                      start={{x: 0, y: 0}} end={{x: 1, y: 1}}
                      style={styles.cardGradient}
                    >
                        <View style={styles.headerRow}>
                           <View style={styles.userCountBadge}>
                             <Text style={styles.userCountText}>👤 {categories[0].count}</Text>
                           </View>
                           <View style={styles.arrowButton}>
                             <Text style={styles.arrowText}>↗</Text>
                           </View>
                        </View>
                        
                        <View style={styles.emojiContainer}>
                          <Text style={styles.categoryEmojiLarge}>{categories[0].emoji}</Text>
                        </View>
                        <Text style={styles.cardTitle}>{categories[0].title}</Text>
                    </LinearGradient>
                 </AdvancedGlass>
              </View>

              {/* Right Column */}
              <View style={styles.rightColumn}>
                {categories.slice(1).map((cat) => (
                  <AdvancedGlass key={cat.id} style={styles.smallCard} borderRadius={20}>
                    <LinearGradient
                      colors={cat.colors}
                      start={{x: 0, y: 0}} end={{x: 1, y: 1}}
                      style={styles.cardGradient}
                    >
                      <View style={styles.headerRow}>
                        <View style={styles.userCountBadge}>
                          <Text style={styles.userCountText}>👤 {cat.count}</Text>
                        </View>
                        <View style={styles.arrowButton}>
                          <Text style={styles.arrowText}>↗</Text>
                        </View>
                      </View>
                        <View style={styles.emojiContainerSmall}>
                           <Text style={styles.categoryEmojiSmall}>{cat.emoji}</Text>
                        </View>
                        <Text style={styles.cardTitle}>{cat.title}</Text>
                    </LinearGradient>
                  </AdvancedGlass>
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#FF1A85',
    padding: 2,
  },
  avatarGradient: {
    flex: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF1A85',
    borderWidth: 2,
    borderColor: '#000',
  },
  greetingTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  icon: {
    fontSize: 18,
    color: '#FFF',
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 15,
  },
  featuredCard: {
    height: 220,
    overflow: 'hidden',
    marginBottom: 25,
  },
  featuredContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  featuredImagePlaceholder: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredEmoji: {
    fontSize: 80,
  },
  featuredLabel: {
    position: 'absolute',
    bottom: 20,
    textAlign: 'center',
    color: '#FFF',
    fontSize: 22,
    fontWeight: '700',
    zIndex: 2,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  gridSection: {
    gap: 15,
  },
  gridHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  gridTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    textTransform: 'lowercase',
  },
  viewAll: {
    color: '#FF78B6',
    fontSize: 12,
  },
  gridContainer: {
    flexDirection: 'row',
    gap: 12,
    height: 340,
  },
  leftColumn: {
    flex: 1,
  },
  rightColumn: {
    flex: 1,
    gap: 12,
  },
  largeCard: {
    flex: 1,
    overflow: 'hidden',
  },
  smallCard: {
    flex: 1,
    overflow: 'hidden',
  },
  cardGradient: {
    flex: 1,
    padding: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    zIndex: 2,
  },
  userCountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  userCountText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  arrowButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emojiContainer: {
     flex: 1,
     justifyContent: 'center',
     alignItems: 'center',
  },
  categoryEmojiLarge: {
    fontSize: 60,
  },
  emojiContainerSmall: {
     flex: 1,
     justifyContent: 'center',
     alignItems: 'center',
  },
  categoryEmojiSmall: {
    fontSize: 30,
  },
  cardTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    zIndex: 2,
  },
});
