import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";

export const APTOS_CONFIG = {
  dappName: "Quiz3 Trivia",
  dappImageURI: "https://aptos.dev/img/aptos-logo.svg",
  defaultNetwork: Network.TESTNET,
  redirectUri: "quiz3://aptos-connect/callback",
} as const;

const QUIZ_MODULE_ADDRESS =
  process.env.EXPO_PUBLIC_QUIZ_MODULE_ADDRESS ?? "0x1";

export const getAptosClient = () => {
  const apiKey = process.env.EXPO_PUBLIC_APTOS_API_KEY;
  return new Aptos(
    new AptosConfig({
      network: Network.TESTNET,
      ...(apiKey && {
        clientConfig: { API_KEY: apiKey },
      }),
    })
  );
};

export const getQuizModuleAddress = () => QUIZ_MODULE_ADDRESS;

export function getExplorerTxnUrl(txHash: string): string {
  return `https://explorer.aptoslabs.com/txn/${txHash}?network=testnet`;
}
