import { Stack, useRouter, useSegments } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SafeScreen from '@/components/SafeScreen';
import { StatusBar } from 'expo-status-bar';
import { userAuthStore } from '@/store/authSlice';
import { useEffect, useState } from 'react';

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments(); // array of current path segments
  const { checkAuth, user, accessToken } = userAuthStore();

  const [isNavigationReady, setNavigationReady] = useState(false);

  // Wait for segments to be ready before redirecting
  useEffect(() => {
    if (segments.length > 0) {
      setNavigationReady(true);
    }
  }, [segments]);

  // Run authentication check once
  useEffect(() => {
    checkAuth();
  }, []);

  // Perform navigation logic once everything is ready
  useEffect(() => {
    if (!isNavigationReady) return;

    const isAuthScreen = segments[0] === "(auth)";
    const isSignedIn = user && accessToken;

    if (!isSignedIn && !isAuthScreen) {
      router.replace("/(auth)");
    } else if (isSignedIn && isAuthScreen) {
      router.replace("/(tabs)");
    }
  }, [isNavigationReady, user, accessToken, segments]);

  return (
    <SafeAreaProvider>
      <SafeScreen>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(auth)" />
        </Stack>
      </SafeScreen>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
