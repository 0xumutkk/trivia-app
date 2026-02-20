import { useCallback, useMemo } from "react";
import {
  useACActiveAccount,
  useACDappClient,
} from "@aptos-connect/react-native-dapp-sdk";

import { useSimulatorAuth } from "@/contexts/SimulatorAuthContext";

const DEFAULT_CONNECT_TIMEOUT_MS = 60_000;

export type AuthMode = "wallet" | "simulator" | "keyless";

export type AuthConnectResult =
  | { status: "approved" }
  | { status: "cancelled"; message: string }
  | { status: "error"; message: string };

export type AuthAdapter = {
  account: { address: string } | null;
  mode: AuthMode | null;
  isAuthenticated: boolean;
  isSimulatorMode: boolean;
  supportsKeyless: boolean;
  connectWallet: (timeoutMs?: number) => Promise<AuthConnectResult>;
  connectSimulator: () => void;
  connectKeyless: () => Promise<AuthConnectResult>;
  disconnect: () => Promise<void>;
};

export function useAuthAdapter(): AuthAdapter {
  const acDappClient = useACDappClient();
  const aptosAccount = useACActiveAccount(acDappClient);
  const { mockAccount, isSimulatorMode, loginAsSimulator, logoutSimulator } =
    useSimulatorAuth();

  const account = useMemo(() => {
    if (isSimulatorMode && mockAccount) {
      return { address: mockAccount };
    }
    return aptosAccount ?? null;
  }, [aptosAccount, isSimulatorMode, mockAccount]);

  const connectWallet = useCallback(
    async (timeoutMs = DEFAULT_CONNECT_TIMEOUT_MS): Promise<AuthConnectResult> => {
      if (!acDappClient) {
        return {
          status: "error",
          message: "Aptos Connect istemcisi başlatılamadı.",
        };
      }
      try {
        const connectPromise = acDappClient.connect();
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("TIMEOUT")), timeoutMs)
        );
        const response = await Promise.race([connectPromise, timeoutPromise]);
        if (response.args?.status === "approved") {
          return { status: "approved" };
        }
        return {
          status: "cancelled",
          message: "Giriş iptal edildi veya callback alınamadı.",
        };
      } catch (error) {
        const isTimeout =
          error instanceof Error && error.message === "TIMEOUT";
        return {
          status: "error",
          message: isTimeout
            ? "Bağlantı zaman aşımına uğradı."
            : "Bağlantı kurulurken bir hata oluştu.",
        };
      }
    },
    [acDappClient]
  );

  const connectSimulator = useCallback(() => {
    loginAsSimulator();
  }, [loginAsSimulator]);

  const connectKeyless = useCallback(async (): Promise<AuthConnectResult> => {
    return {
      status: "error",
      message:
        "Keyless bu aşamada devre dışı. Simülatör veya cüzdan girişi kullanın.",
    };
  }, []);

  const disconnect = useCallback(async () => {
    if (isSimulatorMode) {
      logoutSimulator();
      return;
    }
    if (acDappClient) {
      await acDappClient.disconnect();
    }
  }, [acDappClient, isSimulatorMode, logoutSimulator]);

  const mode: AuthMode | null = isSimulatorMode
    ? "simulator"
    : account
      ? "wallet"
      : null;

  return {
    account,
    mode,
    isAuthenticated: !!account,
    isSimulatorMode,
    supportsKeyless: false,
    connectWallet,
    connectSimulator,
    connectKeyless,
    disconnect,
  };
}
