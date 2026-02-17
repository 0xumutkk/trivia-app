import { useRouter } from "expo-router";
import { Alert, Pressable, Text, View } from "react-native";

export default function EventsScreen() {
  const router = useRouter();

  const handleMockPress = () => {
    Alert.alert("Yakında", "Bu özellik yakında eklenecek.");
  };

  return (
    <View className="flex-1 bg-[#1a0a2e] px-6 pt-4">
      <Pressable onPress={() => router.back()} className="mb-6 self-start p-2 active:opacity-70">
        <Text className="text-2xl text-white">←</Text>
      </Pressable>

      <Text className="mb-2 text-2xl font-bold text-white">Etkinlikler</Text>
      <Text className="mb-8 text-white/80">
        Her gün yenilenen sorular, güncel konular!
      </Text>

      <Pressable
        onPress={handleMockPress}
        className="rounded-2xl border-2 border-dashed border-white/30 bg-white/5 p-12 active:opacity-80"
      >
        <View className="items-center">
          <Text className="mb-2 text-6xl">📅</Text>
          <Text className="mb-2 text-lg font-semibold text-white">
            Yakında
          </Text>
          <Text className="text-center text-white/70">
            Etkinlikler henüz hazır değil. Çok yakında sizlerle!
          </Text>
        </View>
      </Pressable>
    </View>
  );
}
