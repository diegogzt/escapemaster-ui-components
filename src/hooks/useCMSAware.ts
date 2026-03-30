import * as React from "react";
import { CMSContext, type CMSContextValue } from "../context/CMSContext";

export interface UseCMSAwareOptions {
  componentSlug?: string;
  defaultData?: any;
}

export interface UseCMSAwareReturn {
  isCMSMode: boolean;
  lang: string;
  fetchCMSData: CMSContextValue["fetchCMSData"];
  isLoading: boolean;
  error: string | null;
  data: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
}

export function useCMSAware(options?: UseCMSAwareOptions): UseCMSAwareReturn {
  const context = React.useContext(CMSContext);
  
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [data, setData] = React.useState<any>(options?.defaultData || null);

  if (!context) {
    return {
      isCMSMode: false,
      lang: "es",
      fetchCMSData: async () => null,
      isLoading: false,
      error: "Not in CMS context",
      data: null,
      setData: () => {},
    };
  }

  const { isCMSMode, lang, fetchCMSData } = context;

  const autoFetch = React.useCallback(
    async (slug: string, params?: Record<string, any>) => {
      if (!isCMSMode) return null;
      
      setIsLoading(true);
      setError(null);
      
      try {
        const result = await fetchCMSData(slug, params);
        setData(result);
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Fetch failed";
        setError(errorMessage);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [isCMSMode, fetchCMSData]
  );

  return {
    isCMSMode,
    lang,
    fetchCMSData: autoFetch,
    isLoading,
    error,
    data,
    setData,
  };
}