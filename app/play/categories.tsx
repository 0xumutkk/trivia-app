import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import {
  getQuestionsByCategory,
  TRIVIA_CATEGORIES,
  TriviaCategory,
} from "@/lib/trivia-data";

export default function CategoriesScreen() {
  const router = useRouter();

  const handleStart = (category: TriviaCategory) => {
    const questionCount = getQuestionsByCategory(category).length;
    if (questionCount === 0) {
      return;
    }
    router.push({
      pathname: "/trivia/[id]",
      params: { id: "1", score: "0", category },
    });
  };

  return (
    <View className="flex-1 bg-[#1a0a2e] px-6 pt-4">
      <Pressable
        onPress={() => router.back()}
        className="mb-6 self-start p-2 active:opacity-70"
      >
        <Text className="text-2xl text-white">←</Text>
      </Pressable>

      <Text className="mb-2 text-2xl font-bold text-white">Kategori Seç</Text>
      <Text className="mb-8 text-sm text-white/80">
        Tek kişilik modu bir kategoriyle başlat.
      </Text>

      {TRIVIA_CATEGORIES.map((category) => {
        const count = getQuestionsByCategory(category.id).length;
        return (
          <Pressable
            key={category.id}
            onPress={() => handleStart(category.id)}
            className="mb-3 rounded-2xl border border-white/20 bg-white/10 p-4 active:opacity-80"
          >
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-semibold text-white">
                {category.label}
              </Text>
              <Text className="text-xs text-white/70">{count} soru</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
