"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Pause, Play } from "lucide-react";

type MotionModeValue = {
  reduced: boolean;
  toggle: () => void;
};

const MotionModeContext = createContext<MotionModeValue>({
  reduced: false,
  toggle: () => undefined,
});

export function MotionModeProvider({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
  }, [reduced]);

  const value = useMemo(
    () => ({
      reduced,
      toggle: () => {
        setReduced((current) => !current);
      },
    }),
    [reduced],
  );

  return <MotionModeContext.Provider value={value}>{children}</MotionModeContext.Provider>;
}

export function useMotionMode() {
  return useContext(MotionModeContext);
}

export function MotionToggle({ compact = false }: { compact?: boolean }) {
  const { reduced, toggle } = useMotionMode();
  const label = reduced ? "Activar movimiento" : "Pausar movimiento";

  return (
    <button
      type="button"
      className={`motion-toggle ${compact ? "is-compact" : ""}`}
      onClick={toggle}
      aria-pressed={reduced}
      aria-label={label}
      title={label}
    >
      {reduced ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      {!compact && <span>{label}</span>}
    </button>
  );
}
