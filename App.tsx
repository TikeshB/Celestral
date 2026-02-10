/**
 * Liquid Glass UI Kit
 * @format
 */

import { StatusBar, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeSelectScreen } from './src/screens/ThemeSelectScreen';
import { GlassNavigator } from './src/navigation/GlassNavigator';
import { DecentNavigator } from './src/navigation/DecentNavigator';

export type RootStackParamList = {
  ThemeSelect: undefined;
  GlassFlow: undefined;
  DecentFlow: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <View style={styles.container}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="ThemeSelect"
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#000000' },
            }}>
            <Stack.Screen name="ThemeSelect" component={ThemeSelectScreen} />
            <Stack.Screen name="GlassFlow" component={GlassNavigator} />
            <Stack.Screen name="DecentFlow" component={DecentNavigator} />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
