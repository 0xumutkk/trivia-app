import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";

import { useSimulatorAuth } from "@/contexts/SimulatorAuthContext";
import { useActiveAccount } from "@/hooks/useActiveAccount";

export default function HomeScreen() {
  const account = useActiveAccount();
  const { isSimulatorMode } = useSimulatorAuth();
  const router = useRouter();

  useEffect(() => {
    if (!account) {
      router.replace("/");
    }
  }, [account, router]);

  if (!account) {
    return null;
  }

  const handleTekBasina = () => {
    router.push(`/trivia/1`);
  };

  const handleKarsilikli = () => {
    router.push("/play/versus");
  };

  const handleEtkinlikler = () => {
    router.push("/play/events");
  };

  return (
    <View className="flex-1 bg-[#1a0a2e] px-6 pt-4">
      <Text className="mb-6 mt-2 text-2xl font-bold text-white">
        Hemen Oyna
      </Text>

      {/* TEK BAŞINA */}
      <Pressable onPress={handleTekBasina} className="mb-4 active:opacity-90">
        <View className="overflow-hidden rounded-2xl bg-[#e85d04] p-5">
          <View className="flex-row flex-wrap gap-2">
            <View className="h-8 w-8 rounded-full bg-white/30" />
            <View className="h-8 w-8 rounded-full bg-white/30" />
            <View className="h-8 w-8 rounded-full bg-white/30" />
            <View className="h-8 w-8 rounded-full bg-white/30" />
          </View>
          <Text className="mt-3 text-xl font-bold text-white">TEK BAŞINA</Text>
          <View className="mt-2 self-start rounded-lg border border-red-300 bg-white/20 px-3 py-1">
            <Text className="text-sm font-medium text-white">
              Onlarca eşsiz kategori!
            </Text>
          </View>
        </View>
      </Pressable>

      {/* KARŞILIKLI */}
      <Pressable onPress={handleKarsilikli} className="mb-4 active:opacity-90">
        <View className="overflow-hidden rounded-2xl bg-[#22c55e] p-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-row gap-1">
              <View className="rounded-full bg-white/30 px-2 py-1">
                <Text className="text-xs font-medium text-white">1vs1</Text>
              </View>
              <View className="rounded-full bg-white/30 px-2 py-1">
                <Text className="text-xs font-medium text-white">Özel Oda</Text>
              </View>
              <View className="rounded-full bg-white/30 px-2 py-1">
                <Text className="text-xs font-medium text-white">5'li</Text>
              </View>
            </View>
            <View className="flex-row gap-2">
              <View className="h-10 w-10 rounded-full bg-white/40" />
              <View className="h-10 w-10 rounded-full bg-white/40" />
            </View>
          </View>
          <Text className="mt-3 text-xl font-bold text-white">KARŞILIKLI</Text>
          <Text className="mt-1 text-sm text-white/90">
            Arkadaşlarınla ya da rastgele rakiplerle yarış!
          </Text>
        </View>
      </Pressable>

      {/* ETKİNLİKLER */}
      <Pressable onPress={handleEtkinlikler} className="mb-4 active:opacity-90">
        <View className="overflow-hidden rounded-2xl bg-[#0ea5e9] p-5">
          <View className="absolute right-4 top-4">
            <View className="h-10 w-10 items-center justify-center rounded-lg bg-white/30">
              <Text className="text-lg">📅</Text>
            </View>
          </View>
          <View className="flex-row gap-2">
            <View className="h-8 w-8 rounded-full bg-white/30" />
            <View className="h-8 w-8 rounded-full bg-white/30" />
            <View className="h-8 w-8 rounded-full bg-white/30" />
          </View>
          <Text className="mt-3 text-xl font-bold text-white">ETKİNLİKLER</Text>
          <Text className="mt-1 text-sm text-white/90">
            Her gün yenilenen sorular, güncel konular!
          </Text>
        </View>
      </Pressable>

      {isSimulatorMode && (
        <Text className="mt-4 text-center text-xs text-amber-400/80">
          Simülatör modu
        </Text>
      )}
    </View>
  );
}
