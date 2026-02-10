import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DecentLandingScreen } from '../screens/decent/DecentLandingScreen';
import { DecentLoginScreen } from '../screens/decent/DecentLoginScreen';
import { DecentSignupScreen } from '../screens/decent/DecentSignupScreen';
import { DecentOnboardingProfile } from '../screens/decent/DecentOnboardingProfile';
import { DecentOnboardingInterests } from '../screens/decent/DecentOnboardingInterests';
import { DecentOnboardingLifestyle } from '../screens/decent/DecentOnboardingLifestyle';
import { DecentTabNavigator } from './DecentTabNavigator';

export type DecentStackParamList = {
  Landing: undefined;
  Auth: undefined;
  Signup: undefined;
  OnboardingProfile: undefined;
  OnboardingInterests: undefined;
  OnboardingLifestyle: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<DecentStackParamList>();

export const DecentNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Landing"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#000000' },
      }}
    >
      <Stack.Screen name="Landing" component={DecentLandingScreen} />
      <Stack.Screen name="Auth" component={DecentLoginScreen} />
      <Stack.Screen name="Signup" component={DecentSignupScreen} />
      <Stack.Screen name="OnboardingProfile" component={DecentOnboardingProfile} />
      <Stack.Screen name="OnboardingInterests" component={DecentOnboardingInterests} />
      <Stack.Screen name="OnboardingLifestyle" component={DecentOnboardingLifestyle} />
      <Stack.Screen name="Main" component={DecentTabNavigator} />
    </Stack.Navigator>
  );
};
