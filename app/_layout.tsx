import FontAwesome from "@expo/vector-icons/FontAwesome";
import { ReactNativeACDappClientContextProvider } from "@aptos-connect/react-native-dapp-sdk";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";

import { SimulatorAuthProvider } from "@/contexts/SimulatorAuthContext";
import { useColorScheme } from "@/components/useColorScheme";
import { APTOS_CONFIG } from "@/lib/aptos";

import "../global.css";

export {
  ErrorBoundary,
} from "expo-router";

export const unstable_settings = {
  initialRouteName: "index",
};

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ReactNativeACDappClientContextProvider config={APTOS_CONFIG}>
        <SimulatorAuthProvider>
          <RootLayoutNav />
        </SimulatorAuthProvider>
      </ReactNativeACDappClientContextProvider>
    </QueryClientProvider>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="trivia/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="trivia/result" options={{ headerShown: false }} />
        <Stack.Screen name="play/categories" options={{ headerShown: false }} />
        <Stack.Screen name="play/versus" options={{ headerShown: false }} />
        <Stack.Screen name="play/events" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: "modal" }} />
      </Stack>
    </ThemeProvider>
  );
}
