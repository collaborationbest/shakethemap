"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AddressSuggestion = {
  label: string;
  coordinates: [number, number];
  city: string;
  postcode: string;
  context: string;
};

interface AddressAutocompleteProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

export function AddressAutocomplete({
  id,
  label,
  value,
  onChange,
  placeholder = "Commencez à taper votre adresse...",
  required = false,
  className = "",
}: AddressAutocompleteProps) {
  const [addressSuggestions, setAddressSuggestions] = useState<AddressSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);
  const addressTimeoutRef = useRef<NodeJS.Timeout>();
  const containerRef = useRef<HTMLDivElement>(null);

  // Fermer les suggestions quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Rechercher des adresses via l'API Google Places
  const searchAddresses = async (query: string) => {
    if (!query || query.length < 3) {
      setAddressSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setIsLoadingAddress(true);
    try {
      const response = await fetch(`/api/places/autocomplete?input=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (data.status === "OK" && data.predictions) {
        const suggestions: AddressSuggestion[] = data.predictions.map((prediction: any) => ({
          label: prediction.description,
          coordinates: [0, 0], // Les coordonnées seront récupérées plus tard si nécessaire
          city: prediction.terms[prediction.terms.length - 2]?.value || "",
          postcode: "",
          context: prediction.structured_formatting.secondary_text || "",
        }));

        setAddressSuggestions(suggestions);
        setShowSuggestions(suggestions.length > 0);
      } else {
        setAddressSuggestions([]);
        setShowSuggestions(false);
      }
    } catch (error) {
      console.error("Erreur lors de la recherche d'adresse:", error);
      setAddressSuggestions([]);
      setShowSuggestions(false);
    } finally {
      setIsLoadingAddress(false);
    }
  };

  // Gérer la saisie d'adresse avec debounce
  const handleAddressChange = (inputValue: string) => {
    onChange(inputValue);

    // Clear le timeout précédent
    if (addressTimeoutRef.current) {
      clearTimeout(addressTimeoutRef.current);
    }

    // Démarrer un nouveau timeout
    addressTimeoutRef.current = setTimeout(() => {
      searchAddresses(inputValue);
    }, 300); // 300ms de debounce
  };

  // Sélectionner une suggestion d'adresse
  const selectAddress = (suggestion: AddressSuggestion) => {
    onChange(suggestion.label);
    setShowSuggestions(false);
    setAddressSuggestions([]);
  };

  return (
    <div ref={containerRef} className="relative space-y-2">
      {label && (
        <Label htmlFor={id} className="font-semibold text-gray-900 text-lg">
          {label}
          {required && "*"}
        </Label>
      )}

      <div className="relative">
        <Input
          id={id}
          type="text"
          value={value}
          onChange={(e) => handleAddressChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full border-2 border-gray-300 p-4 text-base focus:border-black ${className}`}
          style={{ borderRadius: "16px" }}
          onFocus={() => {
            if (addressSuggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
        />

        {isLoadingAddress && (
          <div className="-translate-y-1/2 absolute top-1/2 right-3 transform">
            <div className="h-4 w-4 animate-spin rounded-full border-gray-900 border-b-2"></div>
          </div>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && addressSuggestions.length > 0 && (
        <div className="absolute z-50 max-h-60 w-full overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-lg">
          {addressSuggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              onClick={() => selectAddress(suggestion)}
              className="w-full border-gray-100 border-b px-4 py-3 text-left last:border-b-0 hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
            >
              <div className="font-medium text-gray-900 text-sm">{suggestion.label}</div>
              {suggestion.context && (
                <div className="mt-1 text-gray-500 text-xs">{suggestion.context}</div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
