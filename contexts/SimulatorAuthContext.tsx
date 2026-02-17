"use client";

import React, { createContext, useContext, useState } from "react";

const MOCK_ADDRESS = "0xsimulator1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab";

type SimulatorAuthContextType = {
  mockAccount: string | null;
  isSimulatorMode: boolean;
  loginAsSimulator: () => void;
  logoutSimulator: () => void;
};

const SimulatorAuthContext = createContext<SimulatorAuthContextType | null>(null);

export function SimulatorAuthProvider({ children }: { children: React.ReactNode }) {
  const [mockAccount, setMockAccount] = useState<string | null>(null);

  const loginAsSimulator = () => {
    setMockAccount(MOCK_ADDRESS);
  };

  const logoutSimulator = () => {
    setMockAccount(null);
  };

  return (
    <SimulatorAuthContext.Provider
      value={{
        mockAccount,
        isSimulatorMode: !!mockAccount,
        loginAsSimulator,
        logoutSimulator,
      }}
    >
      {children}
    </SimulatorAuthContext.Provider>
  );
}

export function useSimulatorAuth() {
  const ctx = useContext(SimulatorAuthContext);
  if (!ctx) throw new Error("useSimulatorAuth must be used within SimulatorAuthProvider");
  return ctx;
}
