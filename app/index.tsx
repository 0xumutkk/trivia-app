import { useACActiveAccount, useACDappClient } from "@aptos-connect/react-native-dapp-sdk";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";

import { ConnectButton } from "@/components/ConnectButton";

export default function LoginScreen() {
  const client = useACDappClient();
  const account = useACActiveAccount(client);
  const router = useRouter();

  useEffect(() => {
    if (account) {
      router.replace("/(tabs)");
    }
  }, [account, router]);

  return (
    <View className="flex-1 items-center justify-center bg-white px-6 dark:bg-gray-900">
      <Text className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
        Quiz3 Trivia
      </Text>
      <Text className="mb-8 text-center text-gray-600 dark:text-gray-400">
        Aptos Keyless ile giriş yaparak bilgi yarışmasına katıl
      </Text>
      <ConnectButton />
    </View>
  );
}
