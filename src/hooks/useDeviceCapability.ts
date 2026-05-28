import { useEffect, useState } from "react";

export type DeviceTier = "low" | "high";

export function useDeviceCapability(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>("high");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const cores = (navigator as any).hardwareConcurrency ?? 4;
    const mem = (navigator as any).deviceMemory ?? 4;
    const small = window.innerWidth < 768;

    const lowSignals = (isCoarse && small) || cores <= 4 || mem <= 4 || mqReduce.matches;
    setTier(lowSignals ? "low" : "high");
  }, []);

  return tier;
}
