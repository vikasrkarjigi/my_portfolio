"use client";

import { MotionConfig } from "framer-motion";
import { LensProvider } from "@/lib/lens";

/** App-wide client providers: honour the visitor's reduced-motion setting and share the hiring lens. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LensProvider>{children}</LensProvider>
    </MotionConfig>
  );
}
