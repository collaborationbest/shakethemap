// features/address/hooks/useAddressAutocomplete.ts
import { useEffect, useState } from "react";
import { aiService } from "../services/aiService";

export function useAISuggestion(query: string, context?: string) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debounce (pour ne pas spammer l'API à chaque frappe)
  useEffect(() => {
    if (!query || query.length < 3) {
      setSuggestions([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await aiService.getAISuggestions(query, context);
        setSuggestions(data ? [data] : []); // sécurité
      } catch (err) {
        console.error("AI suggestion error:", err);
        setError("Unable to fetch AI suggestions");
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 300); // délai de debounce (ms)

    return () => clearTimeout(timeout);
  }, [query, context]);

  const clearSuggestions = () => setSuggestions([]);

  return { suggestions, loading, error, clearSuggestions };
}
