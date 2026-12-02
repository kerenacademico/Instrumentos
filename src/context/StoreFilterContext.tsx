"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { InstrumentCategory } from "@/types/instrument";

export type StageCategoryFilter = "todas" | InstrumentCategory;

interface StoreFilterContextValue {
  selectedCategory: StageCategoryFilter;
  setSelectedCategory: (cat: StageCategoryFilter) => void;
  activeBafleIndex: number;
  setActiveBafleIndex: (idx: number) => void;
  selectCategoryAndScroll: (cat: StageCategoryFilter) => void;
}

const StoreFilterContext = createContext<StoreFilterContextValue | null>(null);

function findVisibleTarget(id: string): HTMLElement | null {
  return (
    Array.from(
      document.querySelectorAll<HTMLElement>(`[id="${id}"]`)
    ).find((element) => {
      const bounds = element.getBoundingClientRect();
      return bounds.width > 0 && bounds.height > 0;
    }) ?? null
  );
}

export function StoreFilterProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<StageCategoryFilter>("todas");
  const [activeBafleIndex, setActiveBafleIndex] = useState(0);

  const selectCategoryAndScroll = useCallback((cat: StageCategoryFilter) => {
    setSelectedCategory(cat);
    requestAnimationFrame(() => {
      const el = findVisibleTarget("instrumentos");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const value = useMemo(
    () => ({
      selectedCategory,
      setSelectedCategory,
      activeBafleIndex,
      setActiveBafleIndex,
      selectCategoryAndScroll,
    }),
    [
      selectedCategory,
      activeBafleIndex,
      selectCategoryAndScroll,
    ]
  );

  return (
    <StoreFilterContext.Provider value={value}>
      {children}
    </StoreFilterContext.Provider>
  );
}

export function useStoreFilter(): StoreFilterContextValue {
  const ctx = useContext(StoreFilterContext);
  if (!ctx) {
    throw new Error(
      "useStoreFilter debe usarse dentro de un StoreFilterProvider"
    );
  }
  return ctx;
}
