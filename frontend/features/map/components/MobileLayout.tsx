"use client";

import { Filter } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { CenterMapSVG } from "@/assets/icons/center-map";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import {
  formatAddress,
  formatSalary,
  getOfferPosition,
  getTravelTime,
  type UserLocation,
} from "@/features/map/utils/map-utils";
import type { OfferPublic } from "@/features/offer/types/offer-public";
import { BottomSheet } from "./BottomSheet";
import { InteractiveMap } from "./InteractiveMap";
import { MapFiltersHeader } from "./MapFiltersHeader";
import { MobileSearchHeader } from "./MobileSearchHeader";
import { OfferDetail } from "./OfferDetail";

interface MobileLayoutProps {
  viewMode: "map" | "list";
  onToggleView: (mode: "map" | "list") => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearch: () => void;
  visibleJobOffers: OfferPublic[];
  selectedJob: string | null;
  setSelectedJob: (jobId: string | null) => void;
  selectedOffer: OfferPublic | null;
  onJobSelect: (jobId: string) => void;
  onBackToList: () => void;
  leafletComponents: any;
  L: any;
  offers: OfferPublic[];
  userLocation: UserLocation | null;
  onUserMarkerDrag: (event: any) => void;
  mapRef: any;
  onMapMove: (coords: [[number, number], [number, number]] | null) => void;
  selectedSector: string | null;
  onSectorChange: (sector: string | null) => void;
  selectedContractType: string | null;
  onContractTypeChange: (contractType: string | null) => void;
  distance: number;
  onDistanceChange: (distance: number) => void;
  selectedDate: string | null;
  onDateChange: (date: string | null) => void;
  onFiltersReset: () => void;
}

export function MobileLayout({
  searchQuery,
  onSearchChange,
  selectedJob,
  setSelectedJob,
  selectedOffer,
  onJobSelect,
  onBackToList,
  leafletComponents,
  L,
  offers,
  userLocation,
  onUserMarkerDrag,
  mapRef,
  onMapMove,
  selectedSector,
  onSectorChange,
  selectedContractType,
  onContractTypeChange,
  distance,
  onDistanceChange,
  selectedDate,
  onDateChange,
  onFiltersReset,
}: MobileLayoutProps) {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const t = useTranslations("MapFilters");

  const handleOfferSelect = (offerId: string) => {
    onJobSelect(offerId);
  };

  const handleBackToList = () => {
    onBackToList();
  };

  return (
    <div className="relative h-full md:hidden">
      {/* Search Header - Fixed at top */}
      <div className="absolute top-0 right-0 left-0 z-[1001]">
        <MobileSearchHeader searchQuery={searchQuery} onSearchChange={onSearchChange} />
      </div>

      {/* Map - Always visible in background */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ pointerEvents: isFilterModalOpen ? "none" : "auto" }}
      >
        <InteractiveMap
          leafletComponents={leafletComponents}
          L={L}
          offers={offers}
          selectedJob={selectedJob}
          userLocation={userLocation}
          onJobSelect={handleOfferSelect}
          onUserMarkerDrag={onUserMarkerDrag}
          mapRef={mapRef}
          onMapMove={onMapMove}
          getOfferPosition={getOfferPosition}
        />
      </div>

      {/* Action buttons - Floating on map below search */}
      <div className="absolute top-20 right-0 left-0 z-[1002] flex items-center justify-between px-4">
        {/* Filter Button */}
        <Button
          variant="floatingWhite"
          size="sm"
          onClick={() => setIsFilterModalOpen(true)}
          className="shadow-md"
        >
          <Filter className="h-4 w-4" />
          <span className="font-semibold text-sm">{t("title")}</span>
        </Button>

        {/* Recenter Button */}
        <Button
          variant="floatingWhite"
          size="icon"
          className="h-10 w-10 rounded-md shadow-md"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (mapRef.current && userLocation) {
              mapRef.current.setView([userLocation.lat, userLocation.lng], 11);
            }
          }}
        >
          <CenterMapSVG />
        </Button>
      </div>

      {/* Filters Modal */}
      <MapFiltersHeader
        selectedSector={selectedSector}
        onSectorChange={onSectorChange}
        selectedContractType={selectedContractType}
        onContractTypeChange={onContractTypeChange}
        distance={distance}
        onDistanceChange={onDistanceChange}
        selectedDate={selectedDate}
        onDateChange={onDateChange}
        onReset={onFiltersReset}
        isModalOpen={isFilterModalOpen}
        setIsModalOpen={setIsFilterModalOpen}
      />

      {/* Bottom Sheet - Only visible when an offer is selected */}
      <div className="hidden md:block">
        <BottomSheet isVisible={selectedJob !== null}>
          {selectedOffer && (
            <OfferDetail
              offer={selectedOffer}
              onBack={handleBackToList}
              onClose={handleBackToList}
              formatAddress={formatAddress}
              formatSalary={formatSalary}
              getTravelTime={(offer) => getTravelTime(offer, userLocation)}
            />
          )}
        </BottomSheet>
      </div>
      <div className="md:hidden">
        <Drawer open={selectedJob !== null} onClose={() => setSelectedJob(null)}>
          <DrawerContent>
            {selectedOffer && (
              <OfferDetail
                offer={selectedOffer}
                onBack={handleBackToList}
                onClose={handleBackToList}
                formatAddress={formatAddress}
                formatSalary={formatSalary}
                getTravelTime={(offer) => getTravelTime(offer, userLocation)}
              />
            )}
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
}
