import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import { MOCK_QUESTIONS, TOTAL_QUESTIONS } from "@/lib/trivia-data";

export default function TriviaScreen() {
  const { id, score: scoreParam } = useLocalSearchParams<{ id: string; score?: string }>();
  const router = useRouter();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(parseInt(scoreParam ?? "0", 10));
  const [timeLeft, setTimeLeft] = useState(15);
  const [timerActive, setTimerActive] = useState(true);

  const questionIndex = Math.max(0, Math.min(parseInt(id ?? "1", 10) - 1, TOTAL_QUESTIONS - 1));
  const question = MOCK_QUESTIONS[questionIndex];
  const currentQuestionNum = questionIndex + 1;

  useEffect(() => {
    if (question) {
      setTimeLeft(question.timeLimit);
      setTimerActive(true);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  }, [id]);

  useEffect(() => {
    if (!timerActive || showResult) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTimerActive(false);
          setShowResult(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerActive, showResult]);

  const handleSelectAnswer = (index: number) => {
    if (showResult) return;
    setTimerActive(false);
    setSelectedAnswer(index);
    setShowResult(true);
    const isCorrect = index === question.correctIndex;
    const points = isCorrect ? question.points + (question.bonusPoints ?? 0) : 0;
    setScore((s) => s + points);
  };

  const handleNext = () => {
    if (currentQuestionNum >= TOTAL_QUESTIONS) {
      router.replace({
        pathname: "/trivia/result",
        params: { score: String(score) },
      });
    } else {
      router.push({
        pathname: `/trivia/${currentQuestionNum + 1}`,
        params: { score: String(score) },
      });
    }
  };

  const getOptionStyle = (index: number) => {
    if (!showResult) {
      return selectedAnswer === index
        ? "border-green-500 bg-green-100"
        : "border-gray-300 bg-white";
    }
    if (index === question.correctIndex) {
      return "border-green-600 bg-green-100";
    }
    if (index === selectedAnswer && index !== question.correctIndex) {
      return "border-red-600 bg-red-100";
    }
    return "border-gray-300 bg-gray-50 opacity-60";
  };

  return (
    <View className="flex-1 bg-[#1a0a2e]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Top bar */}
        <View className="flex-row items-center justify-between px-4 pt-4">
          <Pressable onPress={() => router.back()} className="p-2 active:opacity-70">
            <Text className="text-2xl text-white">←</Text>
          </Pressable>
          <View className="flex-row items-center gap-2">
            <Text className="text-lg font-bold text-white">{score.toLocaleString()}</Text>
            <View className="h-6 w-6 rounded-full bg-amber-400" />
            <Text className="text-lg">🇹🇷</Text>
          </View>
        </View>

        {/* Progress bar */}
        <View className="mt-4 flex-row items-center justify-between px-4">
          <View className="flex-row items-center gap-2 rounded-lg bg-white/20 px-3 py-2">
            <Text className="font-semibold text-white">
              {currentQuestionNum}/{TOTAL_QUESTIONS}
            </Text>
            <View className="h-6 w-6 rounded bg-white/40" />
            <Text className="text-sm text-amber-300">+{question.bonusPoints ?? 15}</Text>
          </View>
          <View className="flex-row items-center gap-1 rounded-lg bg-white/20 px-3 py-2">
            <Text className="text-lg">⏱</Text>
            <Text className="font-bold text-white">{timeLeft}</Text>
          </View>
        </View>

        {/* Question box */}
        <View className="mx-4 mt-6 rounded-2xl bg-white p-5 shadow-lg">
          <View className="flex-row items-start justify-between">
            <Pressable className="p-1">
              <Text className="text-xl">👎</Text>
            </Pressable>
            <Pressable className="p-1">
              <Text className="text-xl">👍</Text>
            </Pressable>
          </View>
          <Text className="mt-2 text-lg font-medium text-gray-900">
            {question.question}
          </Text>
          <View className="mt-2 flex-row items-center gap-1">
            <Text className="text-sm text-amber-600">⭐</Text>
            <Text className="text-sm font-medium text-amber-600">
              +{question.points} puan
            </Text>
          </View>
        </View>

        {/* Answer options */}
        <View className="mt-6 gap-3 px-4">
          {question.options.map((option, index) => (
            <Pressable
              key={index}
              onPress={() => handleSelectAnswer(index)}
              disabled={showResult}
              className={`rounded-xl border-2 px-4 py-4 ${getOptionStyle(index)}`}
            >
              <Text className="text-base font-medium text-gray-900">{option}</Text>
            </Pressable>
          ))}
        </View>

        {/* Result & Next */}
        {showResult && (
          <View className="mt-6 px-4">
            <View className="rounded-xl bg-white/20 p-4">
              <Text className="text-center text-lg font-semibold text-white">
                {selectedAnswer === question.correctIndex ? "Doğru cevap!" : "Yanlış cevap."}
              </Text>
              <Pressable
                onPress={handleNext}
                className="mt-4 rounded-xl bg-green-500 py-3 active:opacity-80"
              >
                <Text className="text-center font-semibold text-white">
                  {currentQuestionNum >= TOTAL_QUESTIONS ? "Sonuçları Gör" : "Sonraki"}
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Power-ups */}
        <View className="mt-8 flex-row justify-center gap-6 px-4">
          <Pressable className="items-center active:opacity-70">
            <View className="h-14 w-14 items-center justify-center rounded-xl border-2 border-amber-400 bg-amber-500/30">
              <Text className="font-bold text-white">50/50</Text>
            </View>
            <View className="mt-1 h-6 w-6 rounded-full bg-amber-400">
              <Text className="text-center text-xs font-bold text-white">200</Text>
            </View>
          </Pressable>
          <Pressable className="items-center active:opacity-70">
            <View className="h-14 w-14 items-center justify-center rounded-xl border-2 border-amber-400 bg-amber-500/30">
              <Text className="font-bold text-white">x2</Text>
            </View>
            <View className="mt-1 h-6 w-6 rounded-full bg-amber-400">
              <Text className="text-center text-xs font-bold text-white">200</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
