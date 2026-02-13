import { useACActiveAccount, useACDappClient } from "@aptos-connect/react-native-dapp-sdk";
import { Link, useRouter } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";

export default function HomeScreen() {
  const client = useACDappClient();
  const account = useACActiveAccount(client);
  const router = useRouter();

  useEffect(() => {
    if (!account) {
      router.replace("/");
    }
  }, [account, router]);

  if (!account) {
    return null;
  }

  return (
    <View className="flex-1 items-center justify-center bg-white px-6 dark:bg-gray-900">
      <Text className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
        Hoş Geldin!
      </Text>
      {account && (
        <Text
          className="mb-6 max-w-full truncate px-4 py-2 font-mono text-sm text-gray-600 dark:text-gray-400"
          numberOfLines={1}
        >
          {account.address}
        </Text>
      )}
      <Link href="/trivia/1" asChild>
        <View className="rounded-lg bg-blue-600 px-8 py-4 active:opacity-80">
          <Text className="font-semibold text-white">Trivia Başlat</Text>
        </View>
      </Link>
    </View>
  );
}
