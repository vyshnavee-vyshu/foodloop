import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* FIRST SCREEN → LOGIN */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* AFTER LOGIN → TABS */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
