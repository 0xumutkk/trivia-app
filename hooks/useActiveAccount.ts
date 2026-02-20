import { useAuthAdapter } from "@/hooks/useAuthAdapter";

/**
 * Gerçek hesap (Aptos Connect) veya simülatör mock hesabı döner.
 * Simülatörde Aptos Connect atlanarak geliştirmeye devam edilebilir.
 */
export function useActiveAccount(): { address: string } | null {
  const { account } = useAuthAdapter();
  return account;
}
