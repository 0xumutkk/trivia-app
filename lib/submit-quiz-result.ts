import type { ACDappClient } from "@aptos-connect/react-native-dapp-sdk";
import { getAptosClient, getQuizModuleAddress } from "./aptos";
import { getSimulatorAccount } from "./simulator-wallet";

export type SubmitQuizResultParams = {
  address: string;
  score: number;
  isSimulatorMode: boolean;
  acDappClient?: ACDappClient | null;
};

export type SubmitQuizResultResult =
  | { success: true; hash: string }
  | { success: false; error: string };

/**
 * Submit quiz score to Aptos blockchain.
 * Simulator: uses private key directly.
 * Real: uses Aptos Connect signAndSubmitTransaction.
 */
export async function submitQuizResult(
  params: SubmitQuizResultParams
): Promise<SubmitQuizResultResult> {
  const { address, score, isSimulatorMode, acDappClient } = params;
  const moduleAddress = getQuizModuleAddress();
  const functionId = `${moduleAddress}::quiz3::submit_score`;

  if (isSimulatorMode) {
    const account = getSimulatorAccount();
    if (!account) {
      return {
        success: false,
        error:
          "Simülatör cüzdanı yapılandırılmamış. EXPO_PUBLIC_SIMULATOR_PRIVATE_KEY ayarlayın.",
      };
    }
    try {
      const aptos = getAptosClient();
      const transaction = await aptos.transaction.build.simple({
        sender: account.accountAddress,
        data: {
          function: functionId as `${string}::${string}::${string}`,
          functionArguments: [score],
        },
      });
      const response = await aptos.transaction.submit.simple({
        transaction,
        senderAuthenticator: account.signTransactionWithAuthenticator(transaction),
      });
      return { success: true, hash: response.hash };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return { success: false, error: message };
    }
  }

  if (!acDappClient) {
    return {
      success: false,
      error: "Aptos Connect bağlantısı yok.",
    };
  }

  try {
    const response = await acDappClient.signAndSubmitTransaction({
      payload: {
        function: functionId as `${string}::${string}::${string}`,
        functionArguments: [score],
      },
    });
    if (response.status !== "approved" || !response.args) {
      return { success: false, error: "İşlem onaylanmadı." };
    }
    return { success: true, hash: response.args.txnHash };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { success: false, error: message };
  }
}
