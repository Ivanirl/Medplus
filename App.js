import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';
import { theme } from './constants/theme';
import { setupNotifications } from './services/notificationService';

export default function App() {
  useEffect(() => {
    setupNotifications();
  }, []);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer
            screenOptions={{
              headerTitleAlign: 'center',
              headerTintColor: '#3a7bd5', // Your primary color
              headerTitleStyle: {
                fontWeight: 'bold',
              },
              headerBackTitleVisible: false,
            }}>
          <StatusBar style="auto" />
          <AppNavigator />
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}