import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { toggleComparisonSlug } from '../lib/programFilters';

interface ComparisonContextValue {
  selectedSlugs: string[];
  toggleSlug: (slug: string) => void;
  clearComparison: () => void;
  isSelected: (slug: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextValue | null>(null);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  // The comparison tray is an explicit user action, never a prefilled demo state.
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const value = useMemo<ComparisonContextValue>(
    () => ({
      selectedSlugs,
      toggleSlug: (slug: string) => setSelectedSlugs((prev) => toggleComparisonSlug(prev, slug, 3)),
      clearComparison: () => setSelectedSlugs([]),
      isSelected: (slug: string) => selectedSlugs.includes(slug),
    }),
    [selectedSlugs],
  );

  return <ComparisonContext.Provider value={value}>{children}</ComparisonContext.Provider>;
}

export function useComparison(): ComparisonContextValue {
  const ctx = useContext(ComparisonContext);
  if (!ctx) {
    throw new Error('useComparison must be used within ComparisonProvider');
  }
  return ctx;
}
