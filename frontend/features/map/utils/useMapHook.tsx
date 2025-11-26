/** biome-ignore-all lint/correctness/useHookAtTopLevel: <> */

import { MapPinHouse } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { OfferPublic } from "@/features/offer/types/offer-public";

interface UserLocation {
  lat: number;
  lng: number;
}

interface UseMapProps {
  leafletComponents: any;
  L: any;
  offers: OfferPublic[];
  mapRef: React.MutableRefObject<any>;
  onMapMove: (coords: [[number, number], [number, number]] | null) => void;
  getOfferPosition: (offer: OfferPublic) => [number, number] | null;
  userLocation: UserLocation | null;
  onUserMarkerDrag: (event: any) => void;
}

const useMapHook = ({
  leafletComponents,
  L,
  offers,
  mapRef,
  onMapMove,
  getOfferPosition,
  userLocation,
  onUserMarkerDrag,
}: UseMapProps) => {
  const [mapInstance, setMapInstance] = useState<any>(null);

  const offersWithPosition = offers.filter((offer) => getOfferPosition(offer) !== null);

  const createColoredIcon = useCallback(
    (colorId: string, size: number) => {
      if (!L) return null;

      return L.divIcon({
        className: "custom-offer-marker",
        html: `
        <img
          src="/octo-map/octo-${colorId}.png"
          style="
            width: auto;
            height: ${size}px;
            display: block;
          "
          alt="marker"
        />
      `,
        iconSize: [size, size],
        iconAnchor: [size / 2, size],
        popupAnchor: [0, -size],
      });
    },
    [L],
  );

  const userLocationIcon = L
    ? L.divIcon({
        className: "user-location-marker",
        html: renderToStaticMarkup(
          (<MapPinHouse size={14} absoluteStrokeWidth className="h-6 w-6 text-black" />) as any,
        ),
        iconSize: [24, 24],
        iconAnchor: [12, 24],
      })
    : null;

  const MapEvents = useCallback(() => {
    const { useMapEvents } = leafletComponents;
    const map = useMapEvents({
      load: () => {
        mapRef.current = map;
        setMapInstance(map);
        const b = map.getBounds();
        const coords: [[number, number], [number, number]] = [
          [b.getSouthWest().lat, b.getSouthWest().lng],
          [b.getNorthEast().lat, b.getNorthEast().lng],
        ];
        onMapMove(coords);
      },
      moveend: () => {
        if (!mapInstance) {
          mapRef.current = map;
          setMapInstance(map);
        }
        const b = map.getBounds();
        const coords: [[number, number], [number, number]] = [
          [b.getSouthWest().lat, b.getSouthWest().lng],
          [b.getNorthEast().lat, b.getNorthEast().lng],
        ];
        onMapMove(coords);
      },
      zoomend: () => {
        if (!mapInstance) {
          mapRef.current = map;
          setMapInstance(map);
        }
        const b = map.getBounds();
        const coords: [[number, number], [number, number]] = [
          [b.getSouthWest().lat, b.getSouthWest().lng],
          [b.getNorthEast().lat, b.getNorthEast().lng],
        ];
        onMapMove(coords);
      },
      mousedown: (e: any) => {
        const target = e.originalEvent?.target || null;
        if (
          target &&
          (target as HTMLElement).closest &&
          (target as HTMLElement).closest(".user-location-marker")
        ) {
          e.originalEvent.stopPropagation();
        }
      },
    });

    useEffect(() => {
      if (map && !mapRef.current) {
        mapRef.current = map;
        setMapInstance(map);
      }
    }, [map]);

    return null;
  }, [leafletComponents, mapRef, onMapMove, mapInstance]);

  const handleRecenterClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (mapInstance && userLocation) {
      mapInstance.setView([userLocation.lat, userLocation.lng], 11);
    }
  };

  const handleZoomIn = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (mapInstance) {
      mapInstance.setZoom(mapInstance.getZoom() + 1);
    }
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (mapInstance) {
      mapInstance.setZoom(mapInstance.getZoom() - 1);
    }
  };

  const userMarkerEventHandlers = {
    dragend: onUserMarkerDrag,
    dragstart: (e: any) => {
      const m = e.target?._map || null;
      if (m) {
        m.dragging.disable();
        m.touchZoom.disable();
        m.doubleClickZoom.disable();
        m.scrollWheelZoom.disable();
        m.boxZoom.disable();
        m.keyboard.disable();
      }
    },
    drag: (e: any) => {
      const m = e.target?._map || null;
      if (m) m.dragging.disable();
    },
  };

  const userMarkerRef = (ref: any) => {
    if (ref) {
      const marker = ref;
      marker.on("dragend", () => {
        setTimeout(() => {
          if (mapRef.current) {
            mapRef.current.dragging.enable();
            mapRef.current.touchZoom.enable();
            mapRef.current.doubleClickZoom.enable();
            mapRef.current.scrollWheelZoom.enable();
            mapRef.current.boxZoom.enable();
            mapRef.current.keyboard.enable();
          }
        }, 100);
      });
    }
  };

  return {
    offersWithPosition,
    createColoredIcon,
    userLocationIcon,
    MapEvents,
    handleRecenterClick,
    handleZoomIn,
    handleZoomOut,
    userMarkerEventHandlers,
    userMarkerRef,
  };
};

export default useMapHook;
