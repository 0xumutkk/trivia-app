import { Network } from "@aptos-labs/ts-sdk";

export const APTOS_CONFIG = {
  dappName: "Quiz3 Trivia",
  dappImageURI: "https://aptos.dev/img/aptos-logo.svg",
  defaultNetwork: Network.TESTNET,
  redirectUri: "quiz3://aptos-connect/callback",
} as const;
