import { Stack } from "expo-router";

export default function PlayLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="categories" />
      <Stack.Screen name="versus" />
      <Stack.Screen name="events" />
    </Stack>
  );
}
