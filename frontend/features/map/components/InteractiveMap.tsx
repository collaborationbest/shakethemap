"use client";

import { useTranslations } from "next-intl";
import { CenterMapSVG } from "@/assets/icons/center-map";
import { MinusIconSVG } from "@/assets/icons/minus-icon";
import { PlusIconSVG } from "@/assets/icons/plus-icon";
import { Button } from "@/components/ui/button";
import type { OfferPublic } from "@/features/offer/types/offer-public";
import useMapHook from "../utils/useMapHook";

interface UserLocation {
  lat: number;
  lng: number;
}

interface InteractiveMapProps {
  leafletComponents: any;
  L: any;
  offers: OfferPublic[];
  selectedJob: string | null;
  userLocation: UserLocation | null;
  onJobSelect: (jobId: string) => void;
  onUserMarkerDrag: (event: any) => void;
  mapRef: React.MutableRefObject<any>;
  onMapMove: (coords: [[number, number], [number, number]] | null) => void;
  getOfferPosition: (offer: OfferPublic) => [number, number] | null;
}

export function InteractiveMap({
  leafletComponents,
  L,
  offers,
  selectedJob,
  userLocation,
  onJobSelect,
  onUserMarkerDrag,
  mapRef,
  onMapMove,
  getOfferPosition,
}: InteractiveMapProps) {
  const {
    offersWithPosition,
    createColoredIcon,
    userLocationIcon,
    MapEvents,
    handleRecenterClick,
    handleZoomIn,
    handleZoomOut,
    userMarkerEventHandlers,
    userMarkerRef,
  } = useMapHook({
    leafletComponents,
    L,
    offers,
    mapRef,
    onMapMove,
    getOfferPosition,
    userLocation,
    onUserMarkerDrag,
  });
  const t = useTranslations("MapPage");
  const { MapContainer, TileLayer, Marker, Popup } = leafletComponents;

  return (
    <div className="relative h-full">
      {/* Map Controls - Recenter and Zoom */}
      <div className="absolute top-4 right-4 z-[10000] hidden flex-col gap-2 md:flex">
        <Button
          variant="floatingWhite"
          size="icon"
          className="h-10 w-10 rounded-md shadow-md"
          onClick={handleRecenterClick}
        >
          <CenterMapSVG />
        </Button>

        {/* Zoom Controls */}
        <div className="flex flex-col rounded-lg bg-white shadow-lg">
          <Button
            id="zoom-in-button"
            type="button"
            variant="floatingWhite"
            className="rounded-md hover:translate-y-[0px] hover:bg-gray-50"
            size="icon"
            onClick={handleZoomIn}
            aria-label="Zoom in"
          >
            <PlusIconSVG />
          </Button>
          <Button
            type="button"
            variant="floatingWhite"
            className="rounded-md hover:translate-y-[0px] hover:bg-gray-50"
            size="icon"
            onClick={handleZoomOut}
            aria-label="Zoom out"
          >
            <MinusIconSVG />
          </Button>
        </div>
      </div>

      <MapContainer
        center={userLocation ? [userLocation.lat, userLocation.lng] : [49.6117, 6.1319]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          attribution=""
          url="https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}{r}.png"
        />

        <MapEvents />

        {offersWithPosition.map((offer) => {
          const position = getOfferPosition(offer);
          if (!position) return null;

          const size = selectedJob === offer.id ? 50 : 40;
          const icon = createColoredIcon(offer.sectors[0], size);

          if (!icon) return null;

          return (
            <Marker
              key={offer.id}
              position={position}
              icon={icon}
              eventHandlers={{ click: () => onJobSelect(offer.id) }}
            />
          );
        })}

        {userLocation && userLocationIcon && (
          <Marker
            position={[userLocation.lat, userLocation.lng]}
            icon={userLocationIcon}
            draggable={true}
            eventHandlers={userMarkerEventHandlers}
            ref={userMarkerRef}
          >
            <Popup>
              <div className="text-center">
                <p className="font-medium">{t("InteractiveMap.your_position")}</p>
                <p className="text-gray-600 text-sm">
                  {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                </p>
                <p className="mt-1 text-gray-500 text-xs">{t("InteractiveMap.hold_and_drag")}</p>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
