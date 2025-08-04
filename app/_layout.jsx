import { Stack, useRouter, useSegments } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SafeScreen from '@/components/SafeScreen';
import { StatusBar } from 'expo-status-bar';
import { userAuthStore } from '@/store/authSlice';
import { useEffect } from 'react';

export default function RootLayout() {
  const router = useRouter();
  const segment = useSegments();//check where have the user
  const {checkAuth,user,accessToken} = userAuthStore();

  useEffect(()=>{
    checkAuth();
  },[])

   useEffect(() => {
    const isAuthScreen = segment[0] === "(auth)";
    const isSignedIn = user && accessToken;

    if (!isSignedIn && !isAuthScreen) router.replace("/(auth)");
    else if (isSignedIn && isAuthScreen) router.replace("/(tabs)");
  }, [user, accessToken, segment]);
  return (
    <SafeAreaProvider>
      {/* these is for good view  SafeScreen*/}
      <SafeScreen> 
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(auth)" />
        </Stack>
      </SafeScreen>
      <StatusBar style="dark"/>
    </SafeAreaProvider>
  );
}
