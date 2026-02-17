import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";

import { ConnectButton } from "@/components/ConnectButton";
import { useSimulatorAuth } from "@/contexts/SimulatorAuthContext";
import { useActiveAccount } from "@/hooks/useActiveAccount";

export default function LoginScreen() {
  const account = useActiveAccount();
  const { loginAsSimulator, isSimulatorMode } = useSimulatorAuth();
  const router = useRouter();

  useEffect(() => {
    if (account) {
      router.replace("/(tabs)");
    }
  }, [account, router]);

  const handleSimulatorLogin = () => {
    loginAsSimulator();
    router.replace("/(tabs)");
  };

  return (
    <View className="flex-1 items-center justify-center bg-white px-6 dark:bg-gray-900">
      <Text className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
        Quiz3 Trivia
      </Text>
      <Text className="mb-8 text-center text-gray-600 dark:text-gray-400">
        Aptos Keyless ile giriş yaparak bilgi yarışmasına katıl
      </Text>
      {__DEV__ && !isSimulatorMode ? (
        <>
          <Pressable
            onPress={handleSimulatorLogin}
            className="mb-4 rounded-lg border-2 border-amber-500 bg-amber-50 px-6 py-3 active:opacity-80 dark:border-amber-600 dark:bg-amber-900/30"
          >
            <Text className="font-semibold text-amber-700 dark:text-amber-400">
              Simülatör Modu – Giriş Yap (Aptos Connect atla)
            </Text>
          </Pressable>
          <Text className="mb-2 text-xs text-gray-500 dark:text-gray-400">
            veya gerçek cihazda:
          </Text>
          <ConnectButton />
        </>
      ) : (
        <ConnectButton />
      )}
    </View>
  );
}
