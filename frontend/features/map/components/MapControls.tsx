// components/map/MapControls.tsx
"use client";

import { ArrowLeft, ArrowRight, Navigation, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

interface MapControlsProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearch: () => void;
  isLocationLoading: boolean;
  locationError: string | null;
  onGetLocation: () => void;
  onClearLocationError: () => void;
  userLocation: { lat: number; lng: number } | null;
}

export function MapControls({
  searchQuery,
  onSearchChange,
  onSearch,
  isLocationLoading,
  locationError,
  onGetLocation,
  onClearLocationError,
  userLocation,
}: MapControlsProps) {
  const router = useRouter();
  const t = useTranslations("MapPage");

  return (
    <>
      {/* Zone de recherche et bouton retour - toujours visible */}
      <div className="absolute top-4 left-4 z-[1000] flex w-96 items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="flex h-16 flex-shrink-0 items-center justify-center bg-white px-4 shadow-lg hover:bg-gray-100"
          style={{ borderRadius: "16px" }}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        {/* Zone de recherche */}
        <div
          className="flex-1 p-4 shadow-lg"
          style={{ borderRadius: "16px", backgroundColor: "#FFED00" }}
        >
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-gray-600" />
              <input
                type="text"
                placeholder={t("MapControls.placeholder_search")}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white py-2 pr-4 pl-10 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-gray-500"
              />
            </div>
            <Button
              onClick={onSearch}
              className="flex-shrink-0 border border-black bg-white px-3 py-2 text-black hover:bg-gray-50"
              style={{ borderRadius: "8px" }}
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Bouton de géolocalisation */}
      <div className="absolute top-4 right-4 z-[1000]">
        <Button
          onClick={onGetLocation}
          disabled={isLocationLoading}
          className="flex h-12 w-12 items-center justify-center bg-white shadow-lg hover:bg-gray-100"
          style={{ borderRadius: "12px" }}
          title={userLocation ? t("MapControls.center_title") : t("MapControls.locate_title")}
        >
          {isLocationLoading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-gray-900 border-b-2"></div>
          ) : (
            <Navigation className={`h-5 w-5 ${userLocation ? "text-blue-600" : "text-gray-600"}`} />
          )}
        </Button>
      </div>

      {/* Message d'erreur de géolocalisation */}
      {locationError && (
        <div className="absolute top-20 right-4 z-[1000] max-w-xs rounded-lg border border-red-400 bg-red-100 px-4 py-3 text-red-700 shadow-lg">
          <p className="text-sm">{locationError}</p>
          <Button
            onClick={onClearLocationError}
            className="absolute top-1 right-2 text-red-700 hover:text-red-900"
          >
            ×
          </Button>
        </div>
      )}
    </>
  );
}
