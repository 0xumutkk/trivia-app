import { useRouter } from "expo-router";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

const MOCK_MODES = [
  {
    id: "birebir",
    title: "Bire Bir",
    description: "Rastgele rakip bul, teke tek oyna.",
    color: "#3b82f6",
  },
  {
    id: "coklu",
    title: "Çoklu",
    description: "Rastgele seçilen rakiplerle 5 kişilik odada oyna.",
    color: "#f97316",
  },
  {
    id: "ozel",
    title: "Özel Oda",
    description: "Arkadaşlarını davet et, 10 kişiye kadar birlikte oyna",
    color: "#22c55e",
  },
];

export default function VersusScreen() {
  const router = useRouter();

  const handleMockPress = () => {
    Alert.alert("Yakında", "Bu özellik yakında eklenecek.");
  };

  return (
    <View className="flex-1 bg-[#1a0a2e] px-6 pt-4">
      <Pressable onPress={() => router.back()} className="mb-6 self-start p-2 active:opacity-70">
        <Text className="text-2xl text-white">←</Text>
      </Pressable>

      <Text className="mb-6 text-2xl font-bold text-white">Karşılıklı</Text>

      {MOCK_MODES.map((mode) => (
        <Pressable
          key={mode.id}
          onPress={handleMockPress}
          className="mb-4 opacity-80 active:opacity-100"
        >
          <View
            className="flex-row items-center justify-between rounded-2xl p-5"
            style={{ backgroundColor: `${mode.color}99` }}
          >
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <Text className="text-xl font-bold text-white">{mode.title}</Text>
                <View className="rounded bg-amber-500/80 px-2 py-0.5">
                  <Text className="text-xs font-medium text-white">Yakında</Text>
                </View>
              </View>
              <Text className="mt-1 text-sm text-white/90">{mode.description}</Text>
            </View>
            <View className="h-12 w-12 rounded-full bg-white/30" />
          </View>
        </Pressable>
      ))}

      <View className="mt-6 opacity-60">
        <TextInput
          placeholder="Oda No Gir"
          placeholderTextColor="#9ca3af"
          editable={false}
          className="rounded-xl border-2 border-white/30 bg-white/10 px-4 py-3 text-white"
        />
      </View>
    </View>
  );
}
