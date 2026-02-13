import { useACDappClient } from "@aptos-connect/react-native-dapp-sdk";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
} from "react-native";

export function ConnectButton() {
  const acDappClient = useACDappClient();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    if (!acDappClient) return;
    setIsConnecting(true);
    try {
      const response = await acDappClient.connect();
      if (response.status === "approved") {
        // Connected successfully
      } else {
        // User rejected or error
      }
    } catch (error) {
      console.error("Connect error:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  if (!acDappClient) {
    return null;
  }

  return (
    <Pressable
      onPress={handleConnect}
      disabled={isConnecting}
      className="bg-blue-600 px-6 py-3 rounded-lg active:opacity-80 disabled:opacity-60"
    >
      <View className="flex-row items-center justify-center gap-2">
        {isConnecting ? (
          <ActivityIndicator color="white" size="small" />
        ) : null}
        <Text className="text-white font-semibold text-base">
          {isConnecting ? "Bağlanıyor..." : "Google ile Giriş Yap"}
        </Text>
      </View>
    </Pressable>
  );
}
