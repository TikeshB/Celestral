import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import LinearGradient from 'react-native-linear-gradient';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ChatsScreen } from '../screens/ChatsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

const TabBarBackground = () => (
  <View style={styles.tabBackground}>
    <LinearGradient
      colors={['rgba(20, 20, 20, 0.55)', 'rgba(10, 10, 10, 0.35)']}
      style={StyleSheet.absoluteFill}
    />
    <LinearGradient
      colors={['rgba(255, 255, 255, 0.22)', 'rgba(255, 255, 255, 0)']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.tabHighlight}
    />
    <View style={styles.tabInnerGlow} />
  </View>
);

const renderTabBarBackground = () => <TabBarBackground />;

const renderHomeIcon = ({ color, focused }: { color: string; focused: boolean }) => (
  <MaterialCommunityIcons
    name={focused ? 'home-variant' : 'home-variant-outline'}
    size={22}
    color={color}
    style={styles.icon}
  />
);

const renderChatsIcon = ({ color, focused }: { color: string; focused: boolean }) => (
  <MaterialCommunityIcons
    name={focused ? 'chat-processing' : 'chat-processing-outline'}
    size={22}
    color={color}
    style={styles.icon}
  />
);

const renderProfileIcon = ({ color, focused }: { color: string; focused: boolean }) => (
  <MaterialCommunityIcons
    name={focused ? 'account' : 'account-outline'}
    size={22}
    color={color}
    style={styles.icon}
  />
);

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.lightPink,
        tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.55)',
        tabBarBackground: renderTabBarBackground,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={DashboardScreen} 
        options={{
          tabBarIcon: renderHomeIcon,
          tabBarLabelStyle: styles.label,
        }}
      />
      <Tab.Screen 
        name="Chats" 
        component={ChatsScreen}
        options={{
          tabBarIcon: renderChatsIcon,
          tabBarBadge: 2,
          tabBarBadgeStyle: { backgroundColor: colors.lightPink },
          tabBarLabelStyle: styles.label,
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarIcon: renderProfileIcon,
          tabBarLabelStyle: styles.label,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 18,
    left: 20,
    right: 20,
    height: Platform.OS === 'ios' ? 74 : 64,
    elevation: 0,
    borderTopWidth: 0,
    backgroundColor: 'transparent',
    borderRadius: 999,
    shadowColor: colors.pink,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
  },
  tabBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden',
  },
  tabHighlight: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 999,
  },
  tabInnerGlow: {
    position: 'absolute',
    top: 2,
    left: 8,
    right: 8,
    height: '35%',
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  icon: {
    marginTop: 6,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    marginBottom: Platform.OS === 'ios' ? 4 : 6,
  },
});
