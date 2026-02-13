import { useACActiveAccount, useACDappClient } from "@aptos-connect/react-native-dapp-sdk";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function ProfileScreen() {
  const client = useACDappClient();
  const account = useACActiveAccount(client);
  const router = useRouter();

  const handleDisconnect = async () => {
    await client.disconnect();
    router.replace("/");
  };

  return (
    <View className="flex-1 items-center justify-center bg-white px-6 dark:bg-gray-900">
      <Text className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
        Profil
      </Text>
      {account && (
        <>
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
