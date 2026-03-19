

"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useIsMobile } from './use-mobile';


interface AppHeaderContextType {
  showHeader: boolean;
  setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
  isMobile: boolean;
  isMobileSearchOpen: boolean;
  setMobileSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppHeaderContext = createContext<AppHeaderContextType | undefined>(undefined);

export function AppHeaderProvider({ children }: { children: ReactNode }) {
  const [showHeader, setShowHeader] = useState(true);
  const [isMobileSearchOpen, setMobileSearchOpen] = useState(false);
  const isMobile = useIsMobile();
  const pathname = usePathname()

  useEffect(() => {
    // This logic is now handled by the AppHeader component itself.
    // We can remove this effect or adjust it if there are global rules.
    // For now, we'll default to true and let the header decide.
    setShowHeader(true);
  }, [pathname, isMobile])
  
  return (
    <AppHeaderContext.Provider value={{ showHeader, setShowHeader, isMobile, isMobileSearchOpen, setMobileSearchOpen }}>
      {children}
    </AppHeaderContext.Provider>
  );
}

export function useAppHeader() {
  const context = useContext(AppHeaderContext);
  if (context === undefined) {
    throw new Error('useAppHeader must be used within an AppHeaderProvider');
  }
  return context;
}
