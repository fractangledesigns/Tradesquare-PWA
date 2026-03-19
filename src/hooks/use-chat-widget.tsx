
"use client"

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface NewChatTarget {
    name: string;
    avatarUrl: string;
    welcomeMessage?: string;
    isAiAssistant?: boolean;
}

interface ChatWidgetContextType {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  newChatTarget: NewChatTarget | null;
  setNewChatTarget: React.Dispatch<React.SetStateAction<NewChatTarget | null>>;
  clearNewChatTarget: () => void;
  aiProductData: any;
  setAiProductData: React.Dispatch<React.SetStateAction<any>>;
  tooltipMessage: string | null;
  setTooltipMessage: React.Dispatch<React.SetStateAction<string | null>>;
  initialMessage: string | null;
  setInitialMessage: React.Dispatch<React.SetStateAction<string | null>>;
}

const ChatWidgetContext = createContext<ChatWidgetContextType | undefined>(undefined);

export function ChatWidgetProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [newChatTarget, setNewChatTarget] = useState<NewChatTarget | null>(null);
  const [aiProductData, setAiProductData] = useState<any>(null);
  const [tooltipMessage, setTooltipMessage] = useState<string | null>(null);
  const [initialMessage, setInitialMessage] = useState<string | null>(null);

  const clearNewChatTarget = () => {
    setNewChatTarget(null);
  };
  
  return (
    <ChatWidgetContext.Provider value={{ open, setOpen, newChatTarget, setNewChatTarget, clearNewChatTarget, aiProductData, setAiProductData, tooltipMessage, setTooltipMessage, initialMessage, setInitialMessage }}>
      {children}
    </ChatWidgetContext.Provider>
  );
}

export function useChatWidget() {
  const context = useContext(ChatWidgetContext);
  if (context === undefined) {
    throw new Error('useChatWidget must be used within a ChatWidgetProvider');
  }
  return context;
}
