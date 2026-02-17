import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { TOTAL_QUESTIONS } from "@/lib/trivia-data";

export default function TriviaResultScreen() {
  const { score } = useLocalSearchParams<{ score: string }>();
  const router = useRouter();
  const finalScore = parseInt(score ?? "0", 10);

  return (
    <View className="flex-1 items-center justify-center bg-[#1a0a2e] px-6">
      <Text className="mb-2 text-2xl font-bold text-white">Oyun Bitti!</Text>
      <Text className="mb-6 text-lg text-white/80">
        {TOTAL_QUESTIONS} sorudan toplam puanın
      </Text>
      <View className="mb-8 rounded-2xl bg-white/20 px-12 py-6">
        <Text className="text-4xl font-bold text-amber-400">
          {finalScore.toLocaleString()}
        </Text>
      </View>
      <Pressable
        onPress={() => router.replace("/(tabs)")}
        className="rounded-xl bg-green-500 px-12 py-4 active:opacity-80"
      >
        <Text className="font-semibold text-white">Ana Sayfaya Dön</Text>
      </Pressable>
    </View>
  );
}
