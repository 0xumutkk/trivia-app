import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

// Mock trivia data for MVP
const MOCK_QUESTIONS = [
  {
    id: "1",
    question: "Aptos blokzinciri hangi programlama dilini kullanır?",
    options: ["Solidity", "Move", "Rust", "Vyper"],
    correctIndex: 1,
  },
  {
    id: "2",
    question: "Aptos Keyless ne sağlar?",
    options: [
      "Geleneksel cüzdan bağlantısı",
      "Sosyal medya ile 1-tıkla giriş",
      "Hardware wallet desteği",
      "Multi-sig imza",
    ],
    correctIndex: 1,
  },
];

export default function TriviaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const question = MOCK_QUESTIONS.find((q) => q.id === id) ?? MOCK_QUESTIONS[0];

  const handleSelectAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
  };

  const getOptionStyle = (index: number) => {
    if (!showResult) {
      return selectedAnswer === index
        ? "border-blue-600 bg-blue-50 dark:bg-blue-900/30"
        : "border-gray-200 dark:border-gray-700";
    }
    if (index === question.correctIndex) {
      return "border-green-600 bg-green-50 dark:bg-green-900/30";
    }
    if (index === selectedAnswer && index !== question.correctIndex) {
      return "border-red-600 bg-red-50 dark:bg-red-900/30";
    }
    return "border-gray-200 dark:border-gray-700 opacity-60";
  };

  return (
    <View className="flex-1 bg-white px-6 py-8 dark:bg-gray-900">
      <Text className="mb-6 text-lg font-medium text-gray-900 dark:text-white">
        {question.question}
      </Text>
      <View className="gap-3">
        {question.options.map((option, index) => (
          <Pressable
            key={index}
            onPress={() => handleSelectAnswer(index)}
            className={`rounded-lg border-2 px-4 py-4 ${getOptionStyle(index)}`}
          >
            <Text className="text-base text-gray-900 dark:text-white">
              {option}
            </Text>
          </Pressable>
        ))}
      </View>
      {showResult && (
        <View className="mt-8 rounded-lg bg-gray-100 p-4 dark:bg-gray-800">
          <Text className="text-center font-medium text-gray-900 dark:text-white">
            {selectedAnswer === question.correctIndex
              ? "Doğru cevap!"
              : "Yanlış cevap."}
          </Text>
        </View>
      )}
    </View>
  );
}
