import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DecentDashboardScreen } from '../screens/decent/DecentDashboardScreen';
import { DecentChatsScreen } from '../screens/decent/DecentChatsScreen';
import { DecentProfileScreen } from '../screens/decent/DecentProfileScreen';
import { decentTheme } from '../theme/decentTheme';

const Tab = createBottomTabNavigator();

const renderHomeIcon = ({ color, focused }: { color: string; focused: boolean }) => (
  <MaterialCommunityIcons name={focused ? 'home-variant' : 'home-variant-outline'} size={22} color={color} />
);

const renderChatsIcon = ({ color, focused }: { color: string; focused: boolean }) => (
  <MaterialCommunityIcons
    name={focused ? 'chat-processing' : 'chat-processing-outline'}
    size={22}
    color={color}
  />
);

const renderProfileIcon = ({ color, focused }: { color: string; focused: boolean }) => (
  <MaterialCommunityIcons name={focused ? 'account' : 'account-outline'} size={22} color={color} />
);

export const DecentTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: decentTheme.colors.pink,
        tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.55)',
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tab.Screen name="Home" component={DecentDashboardScreen} options={{ tabBarIcon: renderHomeIcon }} />
      <Tab.Screen
        name="Chats"
        component={DecentChatsScreen}
        options={{ tabBarIcon: renderChatsIcon, tabBarBadge: 2, tabBarBadgeStyle: styles.badge }}
      />
      <Tab.Screen name="Profile" component={DecentProfileScreen} options={{ tabBarIcon: renderProfileIcon }} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: decentTheme.colors.black,
    borderTopWidth: 1,
    borderTopColor: decentTheme.colors.border,
    height: Platform.OS === 'ios' ? 84 : 70,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 22 : 12,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: -2,
  },
  badge: {
    backgroundColor: decentTheme.colors.pink,
    color: decentTheme.colors.text,
  },
});
