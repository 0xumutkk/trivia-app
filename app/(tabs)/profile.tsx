import { useACDappClient } from "@aptos-connect/react-native-dapp-sdk";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";

import { useSimulatorAuth } from "@/contexts/SimulatorAuthContext";
import { useActiveAccount } from "@/hooks/useActiveAccount";

export default function ProfileScreen() {
  const client = useACDappClient();
  const account = useActiveAccount();
  const { isSimulatorMode, logoutSimulator } = useSimulatorAuth();
  const router = useRouter();

  useEffect(() => {
    if (!account) {
      router.replace("/");
    }
  }, [account, router]);

  const handleDisconnect = async () => {
    if (isSimulatorMode) {
      logoutSimulator();
    } else if (client) {
      await client.disconnect();
    }
    router.replace("/");
  };

  return (
    <View className="flex-1 items-center justify-center bg-white px-6 dark:bg-gray-900">
      <Text className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
        Profil
      </Text>
      {account && (
        <>
          {isSimulatorMode && (
            <Text className="mb-2 text-xs text-amber-600 dark:text-amber-400">
              Simülatör modu
            </Text>
          )}
          <Text
            className="mb-6 max-w-full truncate px-4 py-2 font-mono text-sm text-gray-600 dark:text-gray-400"
            numberOfLines={1}
          >
            {account.address}
          </Text>
          <Pressable
            onPress={handleDisconnect}
            className="rounded-lg bg-red-600 px-6 py-3 active:opacity-80"
          >
            <Text className="font-semibold text-white">Çıkış Yap</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}
