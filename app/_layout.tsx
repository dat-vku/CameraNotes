import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="camera" options={{ title: "Camera" }} />
      <Stack.Screen name="notes" options={{ title: "Notes" }} />
    </Stack>
  );
}
