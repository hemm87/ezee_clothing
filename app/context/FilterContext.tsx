'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export interface FilterState {
  priceRange: [number, number];
  categories: string[];
  sizes: string[];
  colors: string[];
  sortBy: 'featured' | 'price-low' | 'price-high' | 'newest' | 'popular';
  searchQuery: string;
}

interface FilterContextType {
  filters: FilterState;
  updatePriceRange: (range: [number, number]) => void;
  toggleCategory: (category: string) => void;
  toggleSize: (size: string) => void;
  toggleColor: (color: string) => void;
  setSortBy: (sort: FilterState['sortBy']) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
  hasActiveFilters: boolean;
}

const defaultFilters: FilterState = {
  priceRange: [0, 50000],
  categories: [],
  sizes: [],
  colors: [],
  sortBy: 'featured',
  searchQuery: '',
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const updatePriceRange = (range: [number, number]) => {
    setFilters((prev) => ({ ...prev, priceRange: range }));
  };

  const toggleCategory = (category: string) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const toggleSize = (size: string) => {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const toggleColor = (color: string) => {
    setFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  const setSortBy = (sort: FilterState['sortBy']) => {
    setFilters((prev) => ({ ...prev, sortBy: sort }));
  };

  const setSearchQuery = (query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.priceRange[0] !== defaultFilters.priceRange[0] ||
    filters.priceRange[1] !== defaultFilters.priceRange[1] ||
    filters.searchQuery !== '';

  return (
    <FilterContext.Provider
      value={{
        filters,
        updatePriceRange,
        toggleCategory,
        toggleSize,
        toggleColor,
        setSortBy,
        setSearchQuery,
        resetFilters,
        hasActiveFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
}
