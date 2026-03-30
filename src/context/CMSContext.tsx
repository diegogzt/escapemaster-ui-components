import * as React from "react";

export interface CMSContextValue {
  isCMSMode: boolean;
  lang: string;
  apiBaseUrl: string;
  fetchCMSData: (componentSlug: string, params?: Record<string, any>) => Promise<any>;
}

export const CMSContext = React.createContext<CMSContextValue | null>(null);

export interface CMSProviderProps {
  children: React.ReactNode;
  isCMSMode?: boolean;
  lang?: string;
  apiBaseUrl?: string;
}

export function CMSProvider({ 
  children, 
  isCMSMode = false, 
  lang = "es",
  apiBaseUrl = "",
  fetchCMSData
}: CMSProviderProps & { fetchCMSData?: CMSContextValue["fetchCMSData"] }) {
  const contextValue: CMSContextValue = {
    isCMSMode,
    lang,
    apiBaseUrl,
    fetchCMSData: fetchCMSData || (async () => {
      console.warn("[CMSContext] No fetchCMSData provided");
      return null;
    }),
  };

  return (
    <CMSContext.Provider value={contextValue}>
      {children}
    </CMSContext.Provider>
  );
}

export function useCMSContext(): CMSContextValue {
  const context = React.useContext(CMSContext);
  if (!context) {
    throw new Error("useCMSContext must be used within a CMSProvider");
  }
  return context;
}