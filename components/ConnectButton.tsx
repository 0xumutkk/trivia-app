import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  View,
} from "react-native";

import { useAuthAdapter } from "@/hooks/useAuthAdapter";

export function ConnectButton() {
  const { connectWallet } = useAuthAdapter();
  const [isConnecting, setIsConnecting] = useState(false);
  const cancelledRef = useRef(false);

  const handleConnect = async () => {
    cancelledRef.current = false;
    setIsConnecting(true);
    try {
      const response = await connectWallet();

      if (cancelledRef.current) return;

      if (response.status === "approved") {
        // Connected successfully - layout will redirect
      } else if (response.status === "cancelled") {
        Alert.alert("Bağlantı tamamlanamadı", response.message, [
          { text: "Tamam" },
        ]);
      } else {
        Alert.alert("Hata", response.message, [{ text: "Tamam" }]);
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const handleCancel = () => {
    cancelledRef.current = true;
    setIsConnecting(false);
  };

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
