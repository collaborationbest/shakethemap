"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { DesktopLayout } from "@/features/map/components/DesktopLayout";
import { LocationConfirmModal } from "@/features/map/components/LocationConfirmModal";
import { MobileLayout } from "@/features/map/components/MobileLayout";
import { getOfferPosition, type UserLocation } from "@/features/map/utils/map-utils";
import { offerService } from "@/features/offer/services/offerService";
import type { OfferPublic } from "@/features/offer/types/offer-public";

export default function MapPage() {
  const searchParams = useSearchParams();
  const sectorParam = searchParams.get("sector");
  const latParam = searchParams.get("lat");
  const lngParam = searchParams.get("lng");

  const [isClient, setIsClient] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [leafletComponents, setLeafletComponents] = useState<any>(null);
  const [L, setL] = useState<any>(null);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [_isWidgetVisible, setIsWidgetVisible] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<"map" | "list">("list"); // 'map' or 'list'
  const [mapBounds, setMapBounds] = useState<any>(null);

  // Initialiser userLocation avec les params URL si disponibles
  const initialLat = latParam ? Number(latParam) : 49.6117;
  const initialLng = lngParam ? Number(lngParam) : 6.1319;

  const [userLocation, setUserLocation] = useState<UserLocation | null>({
    lat: initialLat,
    lng: initialLng,
  });
  const [_locationError, setLocationError] = useState<string | null>(null);
  const [_isLocationLoading, setIsLocationLoading] = useState(false);
  const [showLocationConfirm, setShowLocationConfirm] = useState(false);
  const [tempLocation, setTempLocation] = useState<UserLocation | null>(null);
  const [offers, setOffers] = useState<OfferPublic[]>([]);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef<any>(null);
  const t = useTranslations("MapPage");
  const tContract = useTranslations("CriteriaContractType");

  // Filters state
  const [selectedSector, setSelectedSector] = useState<string | null>(sectorParam);
  const [selectedContractType, setSelectedContractType] = useState<string | null>(null);
  const [distance, setDistance] = useState<number>(200); // Par défaut: ∞ (pas de limite)
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const handleFiltersReset = () => {
    setSearchQuery("");
    setSelectedSector(null);
    setSelectedContractType(null);
    setDistance(200);
    setSelectedDate(null);
  };

  // Synchroniser le secteur avec le paramètre URL
  useEffect(() => {
    if (sectorParam) {
      console.log("[MAP] Sector from URL:", sectorParam);
      setSelectedSector(sectorParam);
    }
  }, [sectorParam]);

  // Chargement des offres depuis l'API
  useEffect(() => {
    async function loadOffers() {
      try {
        const offersData = await offerService.getAllPublicOffers();
        setOffers(offersData);
      } catch (error) {
        console.error("[MAP] Erreur lors du chargement des offres:", error);
      } finally {
        setLoading(false);
      }
    }
    loadOffers();
  }, []);

  // Handlers
  const getUserLocation = () => {
    setIsLocationLoading(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError(t("location.geolocation_not_supported"));
      setIsLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        setIsLocationLoading(false);

        if (mapRef.current) {
          mapRef.current.setView([latitude, longitude], 13);
        }
      },
      (error) => {
        let errorMessage = null as string | null;
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = t("location.permission_denied");
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = t("location.position_unavailable");
            break;
          case error.TIMEOUT:
            errorMessage = t("location.timeout");
            break;
          default:
            errorMessage = t("location.generic_error");
        }
        setLocationError(errorMessage);
        setIsLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      },
    );
  };

  const handleUserMarkerDrag = (event: any) => {
    const marker = event.target;
    const position = marker.getLatLng();
    setTempLocation({ lat: position.lat, lng: position.lng });
    setShowLocationConfirm(true);
  };

  const confirmLocationChange = () => {
    if (tempLocation) {
      setUserLocation(tempLocation);
      setTempLocation(null);
    }
    setShowLocationConfirm(false);
  };

  const cancelLocationChange = () => {
    setTempLocation(null);
    setShowLocationConfirm(false);
  };

  const handleJobSelect = (jobId: string) => {
    console.log("[MAP] Job selected:", jobId);
    setSelectedJob(jobId);
    setIsWidgetVisible(true);
  };

  // Recentrer la carte quand selectedJob change
  useEffect(() => {
    console.log(
      "[MAP] useEffect triggered - selectedJob:",
      selectedJob,
      "mapRef.current:",
      mapRef.current,
    );

    if (!selectedJob) {
      console.log("[MAP] No selected job, returning");
      return;
    }

    if (!mapRef.current) {
      console.log("[MAP] mapRef.current is null, retrying in 100ms");
      // Si la carte n'est pas encore prête, réessayer après un court délai
      const timer = setTimeout(() => {
        if (mapRef.current) {
          const selectedOffer = offers.find((offer) => offer.id === selectedJob);
          if (selectedOffer) {
            const position = getOfferPosition(selectedOffer);
            if (position) {
              const [lat, lng] = position;
              console.log("[MAP] Centering map on (delayed):", lat, lng);
              mapRef.current.setView([lat, lng], 13);
            }
          }
        }
      }, 100);
      return () => clearTimeout(timer);
    }

    const selectedOffer = offers.find((offer) => offer.id === selectedJob);
    console.log("[MAP] Selected offer for centering:", selectedOffer);

    if (selectedOffer) {
      const position = getOfferPosition(selectedOffer);
      console.log("[MAP] Offer position:", position);
      if (position) {
        const [lat, lng] = position;
        console.log("[MAP] Flying to:", lat, lng);
        // Utiliser flyTo pour une animation fluide avec zoom
        mapRef.current.flyTo([lat, lng], 13, {
          duration: 1.5, // Durée de l'animation en secondes
        });
      }
    }
  }, [selectedJob, offers]);

  const handleBackToList = () => {
    setSelectedJob(null);
  };

  // MapPage.tsx (extrait)
  const handleMapMove = (coords: [[number, number], [number, number]] | null) => {
    if (!coords) {
      setMapBounds(null);
      return;
    }
    // coords = [[southWestLat, southWestLng], [northEastLat, northEastLng]]
    setMapBounds(coords);
  };

  // Filtrer les offres visibles à l'écran (seulement celles qui ont une position)
  const offersWithPosition = offers.filter((offer) => getOfferPosition(offer) !== null);

  // Appliquer tous les filtres
  const filteredOffers = offersWithPosition.filter((offer) => {
    // Filtre par recherche textuelle
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      const searchableText = [
        offer.title,
        offer.description,
        offer.companyName,
        offer.qualifications || "",
        offer.remarks || "",
        ...offer.sectors,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchableText.includes(query)) {
        return false;
      }
    }

    // Filtre par secteur
    if (selectedSector && !offer.sectors.includes(selectedSector)) {
      return false;
    }

    // Filtre par type de contrat
    if (selectedContractType !== null) {
      const contractTypes = tContract.raw("contractTypes") as Array<{ id: string; title: string }>;
      const selectedContract = contractTypes.find((c) => c.id === selectedContractType);
      if (selectedContract) {
        // Normaliser pour comparaison : "Intérim" -> "INTERIM", "CDI" -> "CDI", "CDD" -> "CDD"
        const normalizedTitle = selectedContract.title
          .toUpperCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        if (offer.contractType !== normalizedTitle) {
          return false;
        }
      }
    }

    // Filtre par distance (désactivé si distance === 200 km)
    if (userLocation && distance < 200) {
      const position = getOfferPosition(offer);
      if (position) {
        const [lat, lng] = position;
        // Formule de Haversine pour calculer la distance
        const R = 6371; // Rayon de la Terre en km
        const dLat = ((lat - userLocation.lat) * Math.PI) / 180;
        const dLng = ((lng - userLocation.lng) * Math.PI) / 180;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos((userLocation.lat * Math.PI) / 180) *
            Math.cos((lat * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distanceKm = R * c;

        if (distanceKm > distance) {
          return false;
        }
      }
    }

    // Filtre par date de publication
    if (selectedDate) {
      const now = new Date();
      const createdAt = new Date(offer.createdAt);
      const diffTime = Math.abs(now.getTime() - createdAt.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (selectedDate === "today" && diffDays > 1) {
        return false;
      }
      if (selectedDate === "week" && diffDays > 7) {
        return false;
      }
      if (selectedDate === "month" && diffDays > 30) {
        return false;
      }
    }

    return true;
  });

  const handleSearch = () => {
    console.log("Searching for:", searchQuery);
  };

  const visibleJobOffers = mapBounds
    ? filteredOffers.filter((offer) => {
        const position = getOfferPosition(offer);
        if (!position) return false;
        const lat = position[0],
          lng = position[1];
        const sw = mapBounds[0];
        const ne = mapBounds[1];
        return lat >= sw[0] && lat <= ne[0] && lng >= sw[1] && lng <= ne[1];
      })
    : filteredOffers;

  useEffect(() => {
    setIsClient(true);

    // Détecter si on est sur mobile
    const checkIsMobile = () => {
      const newIsMobile = window.innerWidth < 768; // md breakpoint
      setIsMobile(newIsMobile);
    };

    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);

    Promise.all([import("react-leaflet"), import("leaflet")]).then(([leaflet, leafletLib]) => {
      setLeafletComponents(leaflet);
      setL(leafletLib.default);
    });

    getUserLocation();

    return () => {
      window.removeEventListener("resize", checkIsMobile);
    };
  }, []);

  if (!isClient || !leafletComponents || !L || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-gray-900 border-b-2"></div>
          <p className="text-gray-600">
            {!isClient || !leafletComponents || !L ? t("loading.map") : t("loading.offers")}
          </p>
        </div>
      </div>
    );
  }

  const selectedOffer = selectedJob
    ? (offers.find((offer) => offer.id === selectedJob) ?? null)
    : null;

  return (
    <div className="h-full overflow-hidden">
      <LocationConfirmModal
        isVisible={showLocationConfirm}
        tempLocation={tempLocation}
        onConfirm={confirmLocationChange}
        onCancel={cancelLocationChange}
      />

      {isMobile ? (
        /* Mobile Layout */
        <MobileLayout
          viewMode={viewMode}
          onToggleView={setViewMode}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearch={handleSearch}
          visibleJobOffers={visibleJobOffers}
          selectedJob={selectedJob}
          setSelectedJob={setSelectedJob}
          selectedOffer={selectedOffer}
          onJobSelect={handleJobSelect}
          onBackToList={handleBackToList}
          leafletComponents={leafletComponents}
          L={L}
          offers={filteredOffers}
          userLocation={userLocation}
          onUserMarkerDrag={handleUserMarkerDrag}
          mapRef={mapRef}
          onMapMove={handleMapMove}
          selectedSector={selectedSector}
          onSectorChange={setSelectedSector}
          selectedContractType={selectedContractType}
          onContractTypeChange={setSelectedContractType}
          distance={distance}
          onDistanceChange={setDistance}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          onFiltersReset={handleFiltersReset}
        />
      ) : (
        /* Desktop Layout */
        <DesktopLayout
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearch={handleSearch}
          visibleJobOffers={visibleJobOffers}
          selectedJob={selectedJob}
          selectedOffer={selectedOffer}
          onJobSelect={handleJobSelect}
          onBackToList={handleBackToList}
          leafletComponents={leafletComponents}
          L={L}
          offers={filteredOffers}
          userLocation={userLocation}
          onUserMarkerDrag={handleUserMarkerDrag}
          mapRef={mapRef}
          onMapMove={handleMapMove}
          selectedSector={selectedSector}
          onSectorChange={setSelectedSector}
          selectedContractType={selectedContractType}
          onContractTypeChange={setSelectedContractType}
          distance={distance}
          onDistanceChange={setDistance}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          onFiltersReset={handleFiltersReset}
        />
      )}
    </div>
  );
}
