import '../styles/global.css';
import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AppState, AppStateStatus } from 'react-native';
import PermissionGate from '@/components/PermissionGate';
import {
  shouldRepromptPermissions,
  requestAllPermissions,
  getPermissionStatuses,
} from '@/services/permissions';

export default function RootLayout() {
  const [showPermissionGate, setShowPermissionGate] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    checkPermissions();

    // Check permissions when app comes to foreground
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, []);

  const handleAppStateChange = async (nextAppState: AppStateStatus) => {
    if (nextAppState === 'active') {
      // Check if we should re-prompt when app becomes active
      const shouldPrompt = await shouldRepromptPermissions();
      if (shouldPrompt) {
        setShowPermissionGate(true);
      }
    }
  };

  const checkPermissions = async () => {
    try {
      const shouldPrompt = await shouldRepromptPermissions();
      setShowPermissionGate(shouldPrompt);
    } catch (error) {
      console.error('Error checking permissions:', error);
    } finally {
      setIsReady(true);
    }
  };

  const handlePermissionsComplete = async () => {
    await requestAllPermissions();
    setShowPermissionGate(false);
  };

  if (!isReady) {
    return null; // Or a splash screen
  }

  if (showPermissionGate) {
    return <PermissionGate onComplete={handlePermissionsComplete} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(auth)" />
        </Stack>
      </Provider>
    </GestureHandlerRootView>
  );
}
