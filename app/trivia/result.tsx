import { useACDappClient } from "@aptos-connect/react-native-dapp-sdk";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import { useAuthAdapter } from "@/hooks/useAuthAdapter";
import { getExplorerTxnUrl } from "@/lib/aptos";
import { getCategoryLabel } from "@/lib/trivia-data";
import { submitQuizResult } from "@/lib/submit-quiz-result";

function parseNumber(value: string | undefined, fallback: number): number {
  const parsed = parseInt(value ?? "", 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export default function TriviaResultScreen() {
  const { score, category, total } = useLocalSearchParams<{
    score: string;
    category?: string;
    total?: string;
  }>();
  const router = useRouter();
  const { account, isSimulatorMode } = useAuthAdapter();
  const acDappClient = useACDappClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  const finalScore = parseNumber(score, 0);
  const totalQuestions = parseNumber(total, 0);
  const categoryLabel = getCategoryLabel(category);
  const explorerUrl = txHash ? getExplorerTxnUrl(txHash) : null;

  const handleSubmitToChain = async () => {
    if (!account) {
      Alert.alert("Hata", "Hesap bulunamadı.");
      return;
    }
    setIsSubmitting(true);
    setTxHash(null);
    try {
      const result = await submitQuizResult({
        address: account.address,
        score: finalScore,
        isSimulatorMode,
        acDappClient: acDappClient ?? undefined,
      });
      if (result.success) {
        setTxHash(result.hash);
      } else {
        Alert.alert("Hata", result.error);
      }
    } catch (err) {
      Alert.alert(
        "Hata",
        err instanceof Error ? err.message : "Zincire gönderilemedi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoHome = () => {
    router.replace("/(tabs)");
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

  return (
    <ScrollView
      className="flex-1 bg-[#1a0a2e]"
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
        paddingVertical: 32,
      }}
    >
      <Text className="mb-2 text-2xl font-bold text-white">Oyun Bitti!</Text>
      <Text className="mb-6 text-lg text-white/80">
        {totalQuestions > 0 ? totalQuestions : "Bu turdaki"} sorudan toplam puanın
      </Text>
      <Text className="mb-3 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
        {categoryLabel}
      </Text>
      <View className="mb-8 rounded-2xl bg-white/20 px-12 py-6">
        <Text className="text-4xl font-bold text-amber-400">
          {finalScore.toLocaleString()}
        </Text>
      </View>

      {txHash ? (
        <View className="mb-6 w-full items-center">
          <Text className="mb-2 text-center text-sm text-green-400">
            İşlem gönderildi!
          </Text>
          <Text
            className="mb-4 max-w-full truncate px-4 font-mono text-xs text-white/80"
            numberOfLines={2}
          >
            {txHash}
          </Text>
          {explorerUrl ? (
            <Pressable
              onPress={() => Linking.openURL(explorerUrl)}
              className="mb-4 rounded-lg border border-sky-400/60 bg-sky-400/10 px-4 py-2 active:opacity-80"
            >
              <Text className="text-center text-xs font-semibold text-sky-300">
                Explorer’da Görüntüle
              </Text>
              <Text className="mt-1 text-center text-[10px] text-sky-200/90">
                {explorerUrl}
              </Text>
            </Pressable>
          ) : null}
          <Pressable
            onPress={handleRestart}
            className="mb-3 rounded-xl border border-white/30 px-12 py-4 active:opacity-80"
          >
            <Text className="font-semibold text-white">Baştan Oyna</Text>
          </Pressable>
          <Pressable
            onPress={handleGoHome}
            className="rounded-xl bg-green-500 px-12 py-4 active:opacity-80"
          >
            <Text className="font-semibold text-white">Ana Sayfaya Dön</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <Pressable
            onPress={handleSubmitToChain}
            disabled={isSubmitting}
            className="mb-4 rounded-xl border-2 border-amber-500 bg-amber-500/20 px-12 py-4 active:opacity-80 disabled:opacity-60"
          >
            <View className="flex-row items-center justify-center gap-2">
              {isSubmitting ? (
                <ActivityIndicator color="#f59e0b" size="small" />
              ) : null}
              <Text className="font-semibold text-amber-400">
                {isSubmitting ? "Gönderiliyor..." : "Zincire Gönder"}
              </Text>
            </View>
          </Pressable>
          <Pressable
            onPress={handleRestart}
            className="mb-4 rounded-xl border border-white/30 px-12 py-4 active:opacity-80"
          >
            <Text className="font-semibold text-white">Baştan Oyna</Text>
          </Pressable>
          <Pressable
            onPress={handleGoHome}
            className="rounded-xl bg-green-500 px-12 py-4 active:opacity-80"
          >
            <Text className="font-semibold text-white">Ana Sayfaya Dön</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}
