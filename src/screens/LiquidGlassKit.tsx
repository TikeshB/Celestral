import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TextInput,
  Dimensions,
  Platform,
} from 'react-native';
import Video from 'react-native-video';
import { GlassButton } from '../components/GlassButton';
import { GlassCard, GlassText } from '../components/GlassCard';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

export const LiquidGlassKit = () => {
  const [searchText, setSearchText] = useState('');

  return (
    <View style={styles.container}>
      {/* Background Video */}
      <Video
        source={{
          uri: 'https://www.w3schools.com/html/mov_bbb.mp4', // Replace with your video
        }}
        style={styles.backgroundVideo}
        muted={true}
        repeat={true}
        resizeMode="cover"
        rate={0.5}
      />

      {/* Gradient overlay for better contrast */}
      <LinearGradient
        colors={[
          'rgba(255, 190, 215, 0.3)',
          'rgba(255, 200, 220, 0.3)',
          'rgba(255, 170, 205, 0.3)',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientOverlay}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <GlassCard
          style={styles.headerCard}
          gradient={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.1)']}
          borderRadius={32}
          intensity="strong">
          <GlassText variant="title">Liquid Glass Kit</GlassText>
          <View style={styles.headerButtons}>
            <View style={styles.smallButton}>
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.05)']}
                style={styles.smallButtonGradient}>
                <GlassText>✕</GlassText>
              </LinearGradient>
            </View>
            <View style={styles.smallButton}>
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.05)']}
                style={styles.smallButtonGradient}>
                <GlassText>—</GlassText>
              </LinearGradient>
            </View>
          </View>
        </GlassCard>

        {/* Main Button Row */}
        <View style={styles.buttonRow}>
          <GlassButton
            title="Secondary"
            variant="pink"
            style={styles.mainButton}
            onPress={() => console.log('Secondary button pressed')}
          />
          <GlassButton
            title="Secondary"
            variant="pink"
            style={styles.mainButton}
            onPress={() => console.log('Secondary button pressed')}
          />
        </View>

        {/* Search and Action Row */}
        <View style={styles.searchRow}>
          {/* Search Input Card */}
          <GlassCard
            style={styles.searchCard}
            gradient={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)']}
            borderRadius={24}>
            <View style={styles.searchInputContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search projects..."
                placeholderTextColor="rgba(255, 255, 255, 0.6)"
                value={searchText}
                onChangeText={setSearchText}
              />
              <View style={styles.addButton}>
                <LinearGradient
                  colors={['rgba(255, 26, 133, 0.8)', 'rgba(247, 6, 112, 0.8)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.addButtonGradient}>
                  <GlassText style={styles.addButtonText}>+</GlassText>
                </LinearGradient>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Checkbox Row */}
        <GlassCard
          style={styles.checkboxCard}
          gradient={['rgba(255, 255, 255, 0.18)', 'rgba(255, 255, 255, 0.08)']}
          borderRadius={28}>
          <View style={styles.checkboxRow}>
            <View style={styles.checkbox}>
              <LinearGradient
                colors={['rgba(255, 26, 133, 0.9)', 'rgba(255, 26, 133, 0.7)']}
                style={styles.checkboxGradient}>
                <GlassText style={styles.checkmark}>✓</GlassText>
              </LinearGradient>
            </View>
            <GlassText style={styles.checkboxText}>Search projects...</GlassText>
            <View style={styles.rightIcon}>
              <LinearGradient
                colors={['rgba(255, 120, 182, 0.6)', 'rgba(255, 26, 133, 0.6)']}
                style={styles.iconCircle}>
                <GlassText>→</GlassText>
              </LinearGradient>
            </View>
          </View>
        </GlassCard>

        {/* Small Actions Row */}
        <View style={styles.smallActionsRow}>
          <View style={styles.smallActionGroup}>
            <GlassCard
              style={styles.roundButton}
              gradient={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)']}
              borderRadius={28}
              onPress={() => console.log('Add pressed')}>
              <GlassText style={styles.roundButtonText}>+</GlassText>
            </GlassCard>

            <GlassCard
              style={styles.roundButton}
              gradient={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)']}
              borderRadius={28}
              onPress={() => console.log('Link pressed')}>
              <GlassText style={styles.roundButtonText}>🔗</GlassText>
            </GlassCard>
          </View>

          <GlassCard
            style={styles.inputCard}
            gradient={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)']}
            borderRadius={24}>
            <TextInput
              style={styles.smallInput}
              placeholder="Create workspace"
              placeholderTextColor="rgba(255, 255, 255, 0.5)"
            />
          </GlassCard>

          <View style={styles.toggleGroup}>
            <GlassCard
              style={styles.toggleButton}
              gradient={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.15)']}
              borderRadius={20}
              onPress={() => console.log('Flee pressed')}>
              <View style={styles.toggleContent}>
                <View style={styles.checkboxSmall}>
                  <LinearGradient
                    colors={['rgba(255, 26, 133, 0.9)', 'rgba(255, 26, 133, 0.7)']}
                    style={styles.checkboxSmallGradient}>
                    <GlassText style={styles.checkmarkSmall}>✓</GlassText>
                  </LinearGradient>
                </View>
                <GlassText style={styles.toggleText}>flee</GlassText>
              </View>
            </GlassCard>

            <GlassCard
              style={styles.iconButton}
              gradient={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)']}
              borderRadius={20}
              onPress={() => console.log('Icon pressed')}>
              <GlassText>⚙️</GlassText>
            </GlassCard>

            <View style={styles.toggleSwitch}>
              <LinearGradient
                colors={['rgba(255, 200, 220, 0.4)', 'rgba(255, 170, 205, 0.4)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.toggleTrack}>
                <View style={styles.toggleThumb}>
                  <GlassText style={styles.toggleThumbText}>+</GlassText>
                </View>
              </LinearGradient>
            </View>
          </View>
        </View>

        {/* Workspace Card */}
        <GlassCard
          style={styles.workspaceCard}
          gradient={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)']}
          borderRadius={24}>
          <View style={styles.workspaceContent}>
            <GlassText style={styles.workspaceText}>Writespace</GlassText>
            <View style={styles.checkIcon}>
              <LinearGradient
                colors={['rgba(255, 120, 182, 0.8)', 'rgba(255, 120, 182, 0.6)']}
                style={styles.checkIconGradient}>
                <GlassText>✓</GlassText>
              </LinearGradient>
            </View>
          </View>
        </GlassCard>

        {/* Tab Buttons */}
        <View style={styles.tabContainer}>
          <View style={styles.tabButtons}>
            <GlassCard
              style={styles.tabButton}
              gradient={['rgba(255, 26, 133, 0.4)', 'rgba(255, 26, 133, 0.2)']}
              borderRadius={20}>
              <GlassText style={styles.tabText}>Toast</GlassText>
              <View style={styles.tabUnderline} />
            </GlassCard>

            <GlassCard
              style={styles.tabButton}
              gradient={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.1)']}
              borderRadius={20}>
              <GlassText style={styles.tabText}>Tabs</GlassText>
            </GlassCard>
          </View>
        </View>

        {/* Invite Member Card */}
        <GlassCard
          style={styles.inviteCard}
          gradient={[
            'rgba(249, 168, 212, 0.3)',
            'rgba(255, 120, 182, 0.3)',
            'rgba(255, 170, 205, 0.3)',
          ]}
          borderRadius={28}>
          <GlassText variant="subtitle" style={styles.inviteTitle}>
            Invite member
          </GlassText>
          <GlassText style={styles.inviteSubtitle}>Upgrade plan</GlassText>

          <View style={styles.upgradeButton}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.1)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.upgradeGradient}>
              <GlassText style={styles.upgradeText}>+ Upgrade plan</GlassText>
            </LinearGradient>
          </View>
        </GlassCard>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  headerCard: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  smallButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  smallButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  mainButton: {
    flex: 1,
  },
  searchRow: {
    marginBottom: 20,
  },
  searchCard: {
    padding: 0,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
  },
  searchInput: {
    flex: 1,
    height: 56,
    color: '#fff',
    fontSize: 16,
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    overflow: 'hidden',
    margin: 3,
  },
  addButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 24,
    fontWeight: '600',
  },
  checkboxCard: {
    marginBottom: 20,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 12,
  },
  checkboxGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    fontSize: 14,
    fontWeight: '700',
  },
  checkboxText: {
    flex: 1,
    fontSize: 15,
  },
  rightIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
  },
  iconCircle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallActionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  smallActionGroup: {
    flexDirection: 'column',
    gap: 12,
  },
  roundButton: {
    width: 56,
    height: 56,
    padding: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roundButtonText: {
    fontSize: 24,
    fontWeight: '600',
  },
  inputCard: {
    flex: 1,
    padding: 0,
    justifyContent: 'center',
  },
  smallInput: {
    paddingHorizontal: 16,
    color: '#fff',
    fontSize: 14,
  },
  toggleGroup: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  toggleButton: {
    padding: 8,
  },
  toggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  checkboxSmall: {
    width: 20,
    height: 20,
    borderRadius: 6,
    overflow: 'hidden',
  },
  checkboxSmallGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkSmall: {
    fontSize: 10,
    fontWeight: '700',
  },
  toggleText: {
    fontSize: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    padding: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleSwitch: {
    width: 60,
    height: 36,
  },
  toggleTrack: {
    flex: 1,
    borderRadius: 18,
    padding: 3,
    justifyContent: 'center',
  },
  toggleThumb: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  toggleThumbText: {
    fontSize: 16,
    color: '#666',
  },
  workspaceCard: {
    marginBottom: 20,
  },
  workspaceContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  workspaceText: {
    fontSize: 16,
    fontWeight: '500',
  },
  checkIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    overflow: 'hidden',
  },
  checkIconGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    marginBottom: 20,
  },
  tabButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  tabButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    position: 'relative',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    right: 20,
    height: 3,
    backgroundColor: 'rgba(255, 26, 133, 0.8)',
    borderRadius: 2,
  },
  inviteCard: {
    marginBottom: 40,
    minHeight: 140,
  },
  inviteTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  inviteSubtitle: {
    fontSize: 13,
    opacity: 0.8,
    marginBottom: 16,
  },
  upgradeButton: {
    alignSelf: 'flex-start',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  upgradeGradient: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  upgradeText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
