"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface CanvasActivityContextValue {
  activeCanvasId: string | null;
  setCanvasVisibility: (id: string, isVisible: boolean) => void;
}

const CanvasActivityContext =
  createContext<CanvasActivityContextValue | null>(null);

export function CanvasActivityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [visibleCanvasIds, setVisibleCanvasIds] = useState<string[]>([]);

  const setCanvasVisibility = useCallback((id: string, isVisible: boolean) => {
    setVisibleCanvasIds((current) => {
      const remaining = current.filter((canvasId) => canvasId !== id);
      return isVisible ? [...remaining, id] : remaining;
    });
  }, []);

  const value = useMemo(
    () => ({
      activeCanvasId: visibleCanvasIds[visibleCanvasIds.length - 1] ?? null,
      setCanvasVisibility,
    }),
    [visibleCanvasIds, setCanvasVisibility]
  );

  return (
    <CanvasActivityContext.Provider value={value}>
      {children}
    </CanvasActivityContext.Provider>
  );
}

export function useCanvasActivity(id: string, isVisible: boolean): boolean {
  const context = useContext(CanvasActivityContext);

  if (!context) {
    throw new Error(
      "useCanvasActivity debe usarse dentro de un CanvasActivityProvider"
    );
  }

  const { activeCanvasId, setCanvasVisibility } = context;

  useEffect(() => {
    setCanvasVisibility(id, isVisible);
    return () => setCanvasVisibility(id, false);
  }, [id, isVisible, setCanvasVisibility]);

  return isVisible && activeCanvasId === id;
}
