
"use client"

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useDebounce } from './use-debounce';

interface SearchContextType {
  isSearchOpen: boolean;
  setIsSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  submittedSearchQuery: string;
  setSubmittedSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  debouncedSearchQuery: string;
  selectedSearchCategory: string | null;
  setSelectedSearchCategory: React.Dispatch<React.SetStateAction<string | null>>;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedSearchQuery, setSubmittedSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [selectedSearchCategory, setSelectedSearchCategory] = useState<string | null>(null);
  
  useEffect(() => {
    if (!isSearchOpen) {
        setSearchQuery('');
        setSelectedSearchCategory(null);
    }
  }, [isSearchOpen]);

  return (
    <SearchContext.Provider value={{ 
        isSearchOpen, 
        setIsSearchOpen, 
        searchQuery, 
        setSearchQuery,
        submittedSearchQuery,
        setSubmittedSearchQuery,
        debouncedSearchQuery, 
        selectedSearchCategory, 
        setSelectedSearchCategory 
    }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
