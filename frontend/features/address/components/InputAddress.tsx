// features/address/components/InputAddress.tsx

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useAddressAutocomplete } from "../hooks/useAddressAutocomplete";

export function InputAddress({
  value,
  onChange,
  onBlur,
  onSelect,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  onBlur?: (v: string) => void;
  onSelect?: (v: string) => void;
  placeholder?: string;
}) {
  const [isManualSelection, setIsManualSelection] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Ne lancer l'autocomplétion que si l'utilisateur a interagi avec l'input
  const { suggestions, loading, clearSuggestions } = useAddressAutocomplete(
    isManualSelection || !hasInteracted ? "" : value,
  );

  const handleSelect = (suggestion: string) => {
    setIsManualSelection(true);
    onChange(suggestion);
    clearSuggestions();
    // Callback pour notifier la sélection
    onSelect?.(suggestion);
  };

  const handleInputChange = (newValue: string) => {
    setIsManualSelection(false);
    setHasInteracted(true); // Marquer comme ayant interagi
    onChange(newValue);
  };

  const handleBlur = () => {
    // Callback pour notifier le blur
    onBlur?.(value);
  };

  return (
    <div className="relative">
      <div className="relative">
        <Input
          value={value}
          onChange={(e) => handleInputChange(e.target.value)}
          onBlur={handleBlur}
          placeholder={placeholder}
          className="pr-8"
        />
        {loading && (
          <div className="-translate-y-1/2 absolute top-1/2 right-2">
            <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
          </div>
        )}
      </div>
      {suggestions.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-white shadow-lg">
          {suggestions.map((s: string) => (
            <li
              key={s}
              onClick={() => handleSelect(s)}
              className="cursor-pointer px-4 py-2 text-sm transition-colors hover:bg-gray-100"
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
