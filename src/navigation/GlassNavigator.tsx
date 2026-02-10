import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LandingScreen } from '../screens/LandingScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { SignupScreen } from '../screens/SignupScreen';
import { OnboardingProfile } from '../screens/OnboardingProfile';
import { OnboardingInterests } from '../screens/OnboardingInterests';
import { OnboardingLifestyle } from '../screens/OnboardingLifestyle';
import { TabNavigator } from './TabNavigator';

export type GlassStackParamList = {
  Landing: undefined;
  Auth: undefined;
  Signup: undefined;
  OnboardingProfile: undefined;
  OnboardingInterests: undefined;
  OnboardingLifestyle: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<GlassStackParamList>();

export const GlassNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Landing"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#000000' },
      }}>
      <Stack.Screen name="Landing" component={LandingScreen} />
      <Stack.Screen name="Auth" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="OnboardingProfile" component={OnboardingProfile} />
      <Stack.Screen name="OnboardingInterests" component={OnboardingInterests} />
      <Stack.Screen name="OnboardingLifestyle" component={OnboardingLifestyle} />
      <Stack.Screen name="Main" component={TabNavigator} />
    </Stack.Navigator>
  );
};
