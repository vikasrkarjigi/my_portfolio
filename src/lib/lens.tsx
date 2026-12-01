"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { RoleId } from "@/content/profile";

/* Hiring lens: the role a visitor picked, shared by the experience section and the command palette. */
type LensCtx = { lens: RoleId | null; setLens: (r: RoleId | null) => void };
const Lens = createContext<LensCtx>({ lens: null, setLens: () => {} });

export function LensProvider({ children }: { children: React.ReactNode }) {
  const [lens, setLensState] = useState<RoleId | null>(null);
  const setLens = useCallback((r: RoleId | null) => setLensState(r), []);
  return <Lens.Provider value={{ lens, setLens }}>{children}</Lens.Provider>;
}

export const useLens = () => useContext(Lens);
