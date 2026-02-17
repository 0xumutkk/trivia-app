import { useACDappClient } from "@aptos-connect/react-native-dapp-sdk";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  View,
} from "react-native";

const CONNECT_TIMEOUT_MS = 60000; // 60 saniye

export function ConnectButton() {
  const acDappClient = useACDappClient();
  const [isConnecting, setIsConnecting] = useState(false);
  const cancelledRef = useRef(false);

  const handleConnect = async () => {
    if (!acDappClient) return;
    cancelledRef.current = false;
    setIsConnecting(true);
    try {
      const timeoutMs = CONNECT_TIMEOUT_MS;
      const connectPromise = acDappClient.connect();
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("TIMEOUT")), timeoutMs)
      );

      const response = await Promise.race([connectPromise, timeoutPromise]);

      if (cancelledRef.current) return;

      if (response.status === "approved") {
        // Connected successfully - layout will redirect
      } else {
        Alert.alert(
          "Bağlantı tamamlanamadı",
          "Giriş iptal edildi veya callback alınamadı. Tarayıcı penceresini kapatıp tekrar deneyin.",
          [{ text: "Tamam" }]
        );
      }
    } catch (error) {
      if (cancelledRef.current) return;
      const isTimeout = error instanceof Error && error.message === "TIMEOUT";
      console.error("Connect error:", error);
      Alert.alert(
        "Hata",
        isTimeout
          ? "Bağlantı zaman aşımına uğradı. Tarayıcı penceresini kapatıp tekrar deneyin."
          : "Bağlantı hatası. Tekrar deneyin.",
        [{ text: "Tamam" }]
      );
    } finally {
      setIsConnecting(false);
    }
  };

  const handleCancel = () => {
    cancelledRef.current = true;
    setIsConnecting(false);
  };

  if (!acDappClient) {
    return null;
  }

  return (
    <View className="items-center gap-2">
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
            {isConnecting ? "Bağlanıyor... (tarayıcı açılmalı)" : "Google ile Giriş Yap"}
          </Text>
        </View>
      </Pressable>
      {isConnecting && (
        <Pressable onPress={handleCancel} className="py-2 active:opacity-70">
          <Text className="text-sm text-gray-500 underline dark:text-gray-400">
            İptal
          </Text>
        </Pressable>
      )}
    </View>
  );
}
