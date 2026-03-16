import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useAppStore } from '../src/store/useAppStore';

export default function RootLayout() {
  const hydrate = useAppStore((s) => s.hydrate);
  const hydrated = useAppStore((s) => s.hydrated);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* enquanto hidrata, cai no index mesmo (vamos mostrar loading lá) */}
      <Stack.Screen name="index" />
      <Stack.Screen name="(onboarding)" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
