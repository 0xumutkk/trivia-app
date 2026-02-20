import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import {
  getCategoryLabel,
  getQuestionsByCategory,
} from "@/lib/trivia-data";

type RoundOutcome = "idle" | "correct" | "wrong" | "timeout";

function parseScore(value: string | undefined): number {
  const parsed = parseInt(value ?? "0", 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

export default function TriviaScreen() {
  const {
    id,
    score: scoreParam,
    category,
  } = useLocalSearchParams<{
    id: string;
    score?: string;
    category?: string;
  }>();
  const router = useRouter();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [roundOutcome, setRoundOutcome] = useState<RoundOutcome>("idle");
  const [roundPoints, setRoundPoints] = useState(0);
  const [score, setScore] = useState(parseScore(scoreParam));
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(true);

  const questions = useMemo(() => {
    const selected = getQuestionsByCategory(category);
    return selected.length > 0 ? selected : getQuestionsByCategory("all");
  }, [category]);
  const totalQuestions = questions.length;
  const questionIndex = Math.max(
    0,
    Math.min(parseInt(id ?? "1", 10) - 1, totalQuestions - 1)
  );
  const question = questions[questionIndex];
  const currentQuestionNum = questionIndex + 1;

  useEffect(() => {
    setScore(parseScore(scoreParam));
  }, [scoreParam]);

  useEffect(() => {
    if (question) {
      setTimeLeft(question.timeLimit);
      setTimerActive(true);
      setSelectedAnswer(null);
      setRoundPoints(0);
      setRoundOutcome("idle");
    }
  }, [id]);

  useEffect(() => {
    if (!timerActive || roundOutcome !== "idle") return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTimerActive(false);
          setRoundOutcome("timeout");
          setRoundPoints(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerActive, roundOutcome]);

  const handleSelectAnswer = (index: number) => {
    if (roundOutcome !== "idle") return;
    setTimerActive(false);
    setSelectedAnswer(index);
    const isCorrect = index === question.correctIndex;
    const timeBonusThreshold = Math.ceil(question.timeLimit / 2);
    const hasTimeBonus = timeLeft >= timeBonusThreshold;
    const earnedPoints = isCorrect
      ? question.points + (hasTimeBonus ? question.bonusPoints ?? 0 : 0)
      : 0;
    setRoundPoints(earnedPoints);
    setScore((s) => s + earnedPoints);
    setRoundOutcome(isCorrect ? "correct" : "wrong");
  };

  const handleNext = () => {
    if (currentQuestionNum >= totalQuestions) {
      router.replace({
        pathname: "/trivia/result",
        params: {
          score: String(score),
          category: category ?? "all",
          total: String(totalQuestions),
        },
      });
    } else {
      const nextId = currentQuestionNum + 1;
      router.push({
        pathname: `/trivia/${nextId}` as "/trivia/[id]",
        params: {
          id: String(nextId),
          score: String(score),
          category: category ?? "all",
        },
      });
    }
  };

  const handleRestart = () => {
    router.replace({
      pathname: "/trivia/[id]",
      params: {
        id: "1",
        score: "0",
        category: category ?? "all",
      },
    });
  };

  const getOptionStyle = (index: number) => {
    if (roundOutcome === "idle") {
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

  if (!question) {
    return (
      <View className="flex-1 items-center justify-center bg-[#1a0a2e] px-6">
        <Text className="mb-6 text-center text-white">
          Bu kategori için soru bulunamadı.
        </Text>
        <Pressable
          onPress={() => router.replace("/play/categories" as never)}
          className="rounded-xl bg-green-500 px-6 py-3 active:opacity-80"
        >
          <Text className="font-semibold text-white">Kategorilere Dön</Text>
        </Pressable>
      </View>
    );
  }

  const shouldShowResult = roundOutcome !== "idle";
  const resultText =
    roundOutcome === "correct"
      ? `Doğru cevap! +${roundPoints} puan`
      : roundOutcome === "wrong"
        ? "Yanlış cevap."
        : "Süre doldu.";
  const shouldShowCorrectAnswer =
    roundOutcome === "wrong" || roundOutcome === "timeout";
  const categoryLabel = getCategoryLabel(category);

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
              {currentQuestionNum}/{totalQuestions}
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
          <View className="mt-2 flex-row items-center justify-between">
            <View className="flex-row items-center gap-1">
              <Text className="text-sm text-amber-600">⭐</Text>
              <Text className="text-sm font-medium text-amber-600">
                +{question.points} puan
              </Text>
            </View>
            <Text className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              {categoryLabel}
            </Text>
          </View>
          <View className="mt-1 flex-row items-center gap-1">
            <Text className="text-sm font-medium text-amber-600">
              Hız bonusu: +{question.bonusPoints ?? 15}
            </Text>
          </View>
        </View>

        {/* Answer options */}
        <View className="mt-6 gap-3 px-4">
          {question.options.map((option, index) => (
            <Pressable
              key={index}
              onPress={() => handleSelectAnswer(index)}
              disabled={shouldShowResult}
              className={`rounded-xl border-2 px-4 py-4 ${getOptionStyle(index)}`}
            >
              <Text className="text-base font-medium text-gray-900">{option}</Text>
            </Pressable>
          ))}
        </View>

        {/* Result & Next */}
        {shouldShowResult && (
          <View className="mt-6 px-4">
            <View className="rounded-xl bg-white/20 p-4">
              <Text className="text-center text-lg font-semibold text-white">
                {resultText}
              </Text>
              {shouldShowCorrectAnswer ? (
                <Text className="mt-2 text-center text-sm text-white/80">
                  Doğru cevap: {question.options[question.correctIndex]}
                </Text>
              ) : null}
              <Pressable
                onPress={handleNext}
                className="mt-4 rounded-xl bg-green-500 py-3 active:opacity-80"
              >
                <Text className="text-center font-semibold text-white">
                  {currentQuestionNum >= totalQuestions ? "Sonuçları Gör" : "Sonraki"}
                </Text>
              </Pressable>
              <Pressable
                onPress={handleRestart}
                className="mt-3 rounded-xl border border-white/30 py-3 active:opacity-80"
              >
                <Text className="text-center font-semibold text-white">
                  Baştan Başlat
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
