/**
 * Simulator mode: sign transactions with a test wallet (private key).
 * Only used when __DEV__ and isSimulatorMode. Never use in production.
 */
import {
  Aptos,
  AptosConfig,
  Ed25519Account,
  Ed25519PrivateKey,
  Network,
} from "@aptos-labs/ts-sdk";

const SIMULATOR_PRIVATE_KEY = process.env.EXPO_PUBLIC_SIMULATOR_PRIVATE_KEY;

let cachedAccount: Ed25519Account | null = null;

/**
 * Get the simulator account. Returns null if SIMULATOR_PRIVATE_KEY is not set.
 */
export function getSimulatorAccount(): Ed25519Account | null {
  if (!__DEV__ || !SIMULATOR_PRIVATE_KEY) {
    return null;
  }
  if (cachedAccount) {
    return cachedAccount;
  }
  try {
    const privateKey = new Ed25519PrivateKey(SIMULATOR_PRIVATE_KEY);
    cachedAccount = new Ed25519Account({ privateKey });
    return cachedAccount;
  } catch {
    return null;
  }
}

/**
 * Get the simulator account address. Returns null if not available.
 */
export function getSimulatorAccountAddress(): string | null {
  const account = getSimulatorAccount();
  return account ? account.accountAddress.toString() : null;
}
