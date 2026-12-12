"use client";

// Pilihan jalur umur tersimpan di localStorage (tanpa SQL baru).
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AGE_PATHS, getAgePath, type AgePath, type AgePathId } from "../data/agePaths";

const KEY = "em-age-path";

interface AgePathState {
  pathId: AgePathId | null;
  path: AgePath | null;
  setPathId: (id: AgePathId) => void;
}

const Ctx = createContext<AgePathState>({ pathId: null, path: null, setPathId: () => {} });

export function AgePathProvider({ children }: { children: React.ReactNode }) {
  const [pathId, setPathIdState] = useState<AgePathId | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw && getAgePath(raw)) setPathIdState(raw as AgePathId);
    } catch {
      /* abaikan */
    }
  }, []);

  const setPathId = useCallback((id: AgePathId) => {
    setPathIdState(id);
    try {
      window.localStorage.setItem(KEY, id);
    } catch {
      /* abaikan */
    }
  }, []);

  return (
    <Ctx.Provider value={{ pathId, path: pathId ? getAgePath(pathId) ?? null : null, setPathId }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAgePath(): AgePathState {
  return useContext(Ctx);
}

export { AGE_PATHS };
