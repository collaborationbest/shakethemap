// features/address/hooks/useAddressAutocomplete.ts
import { useEffect, useState } from "react";
import { addressService } from "../services/addressService";

export function useAddressAutocomplete(query: string) {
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
        const data = await addressService.getAutocompleteAddresses(query);
        setSuggestions(data ? [data] : []); // sécurité
      } catch (err) {
        console.error("Address autocomplete error:", err);
        setError("Unable to fetch address suggestions");
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 300); // délai de debounce (ms)

    return () => clearTimeout(timeout);
  }, [query]);

  const clearSuggestions = () => setSuggestions([]);

  return { suggestions, loading, error, clearSuggestions };
}
