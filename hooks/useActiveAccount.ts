import { useACActiveAccount, useACDappClient } from "@aptos-connect/react-native-dapp-sdk";

import { useSimulatorAuth } from "@/contexts/SimulatorAuthContext";

/**
 * Gerçek hesap (Aptos Connect) veya simülatör mock hesabı döner.
 * Simülatörde Aptos Connect atlanarak geliştirmeye devam edilebilir.
 */
export function useActiveAccount(): { address: string } | null {
  const client = useACDappClient();
  const aptosAccount = useACActiveAccount(client);
  const { mockAccount, isSimulatorMode } = useSimulatorAuth();

  if (isSimulatorMode && mockAccount) {
    return { address: mockAccount };
  }
  return aptosAccount;
}
