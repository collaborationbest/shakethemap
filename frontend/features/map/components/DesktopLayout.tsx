"use client";

import { useState } from "react";
import {
  formatAddress,
  formatSalary,
  getOfferPosition,
  getTravelTime,
  type UserLocation,
} from "@/features/map/utils/map-utils";
import type { OfferPublic } from "@/features/offer/types/offer-public";
import { DesktopSearchHeader } from "./DesktopSearchHeader";
import { InteractiveMap } from "./InteractiveMap";
import { MapFiltersHeader } from "./MapFiltersHeader";
import { OfferDetail } from "./OfferDetail";
import { OffersList } from "./OffersList";

interface DesktopLayoutProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearch: () => void;
  visibleJobOffers: OfferPublic[];
  selectedJob: string | null;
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

export function DesktopLayout({
  searchQuery,
  onSearchChange,
  visibleJobOffers,
  selectedJob,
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
}: DesktopLayoutProps) {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  return (
    <div className="hidden h-full min-w-96 md:flex">
      {/* Left side - Job Offers */}
      <div className="flex w-96 min-w-96 shrink-0 flex-col border-gray-200 border-r bg-white shadow-lg">
        <DesktopSearchHeader searchQuery={searchQuery} onSearchChange={onSearchChange} />

        {/* Offers content */}
        <div className="flex-1 overflow-hidden">
          {selectedJob === null ? (
            <OffersList
              offers={visibleJobOffers}
              onOfferSelect={onJobSelect}
              onClose={() => {}}
              formatAddress={formatAddress}
              formatSalary={formatSalary}
              getTravelTime={(offer) => getTravelTime(offer, userLocation)}
            />
          ) : selectedOffer ? (
            <OfferDetail
              offer={selectedOffer}
              onBack={onBackToList}
              onClose={() => {}}
              formatAddress={formatAddress}
              formatSalary={formatSalary}
              getTravelTime={(offer) => getTravelTime(offer, userLocation)}
            />
          ) : null}
        </div>
      </div>

      {/* Right side - Filters + Map */}
      <div className="flex flex-1 flex-col">
        {/* Filters Header */}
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

        {/* Map */}
        <div className="relative flex-1">
          <InteractiveMap
            leafletComponents={leafletComponents}
            L={L}
            offers={offers}
            selectedJob={selectedJob}
            userLocation={userLocation}
            onJobSelect={onJobSelect}
            onUserMarkerDrag={onUserMarkerDrag}
            mapRef={mapRef}
            onMapMove={onMapMove}
            getOfferPosition={getOfferPosition}
          />
        </div>
      </div>
    </div>
  );
}
