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
  targetInstrumentSlug: string | null;
  clearTargetInstrumentSlug: () => void;
  selectCategoryAndScroll: (cat: StageCategoryFilter) => void;
  jumpToInstrumentStage: (slug: string, category: InstrumentCategory) => void;
  jumpToBafles: (channelIndex?: number) => void;
}

const StoreFilterContext = createContext<StoreFilterContextValue | null>(null);

export function StoreFilterProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<StageCategoryFilter>("todas");
  const [activeBafleIndex, setActiveBafleIndex] = useState(0);
  const [targetInstrumentSlug, setTargetInstrumentSlug] = useState<string | null>(
    null
  );

  const clearTargetInstrumentSlug = useCallback(() => {
    setTargetInstrumentSlug(null);
  }, []);

  const selectCategoryAndScroll = useCallback((cat: StageCategoryFilter) => {
    setSelectedCategory(cat);
    setTargetInstrumentSlug(null);
    requestAnimationFrame(() => {
      const el = document.getElementById("instrumentos");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const jumpToInstrumentStage = useCallback(
    (slug: string, category: InstrumentCategory) => {
      if (selectedCategory !== "todas" && selectedCategory !== category) {
        setSelectedCategory("todas");
      }
      setTargetInstrumentSlug(slug);
    },
    [selectedCategory]
  );

  const jumpToBafles = useCallback((channelIndex?: number) => {
    if (typeof channelIndex === "number") {
      setActiveBafleIndex(channelIndex);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById("bafles");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const value = useMemo(
    () => ({
      selectedCategory,
      setSelectedCategory,
      activeBafleIndex,
      setActiveBafleIndex,
      targetInstrumentSlug,
      clearTargetInstrumentSlug,
      selectCategoryAndScroll,
      jumpToInstrumentStage,
      jumpToBafles,
    }),
    [
      selectedCategory,
      activeBafleIndex,
      targetInstrumentSlug,
      clearTargetInstrumentSlug,
      selectCategoryAndScroll,
      jumpToInstrumentStage,
      jumpToBafles,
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
