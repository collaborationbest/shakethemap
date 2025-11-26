// components/map/OffersList.tsx
"use client";

import { MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getDaysAgo } from "@/features/map/utils/map-utils";
import type { OfferPublic } from "@/features/offer/types/offer-public";
import { getOfferPublicUrl } from "@/features/offer/utils";

interface OffersListProps {
  offers: OfferPublic[];
  onOfferSelect: (offerId: string) => void;
  onClose: () => void;
  formatAddress: (address: any, translation: (key: string) => string) => string;
  formatSalary: (salary: any, translation: (key: string) => string) => string;
  getTravelTime: (offer: OfferPublic) => string;
}

export function OffersList({
  offers,
  onOfferSelect,
  onClose,
  formatAddress,
  getTravelTime,
}: OffersListProps) {
  const router = useRouter();
  const t = useTranslations("MapPage");
  const tu = useTranslations("getDaysAgo");
  const ta = useTranslations("formatAddress");

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-12 items-center justify-center border-gray-200 border-b px-4 md:h-16 md:justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-base text-gray-900 md:text-lg">{t("OffersList.title")}</h2>
          <div className="flex items-center gap-1">
            <span className="text-gray-600 text-xs md:text-sm">(</span>
            <span className="font-bold text-blue-600 text-sm md:text-base">
              {t("OffersList.offers_count", { count: offers.length })}
            </span>
            <span className="text-gray-600 text-xs md:text-sm">)</span>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={onClose}
          className="hidden p-2 hover:bg-gray-100 md:block"
          style={{ borderRadius: "8px" }}
        ></Button>
      </div>
      <ScrollArea className="flex-1">
        {offers.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            <p className="text-sm">{t("OffersList.empty_title")}</p>
            <p className="mt-1 text-xs">{t("OffersList.empty_desc")}</p>
          </div>
        ) : (
          offers.map((offer) => (
            <div
              key={offer.id}
              className="cursor-pointer border-gray-100 border-b bg-white p-4 transition-colors hover:bg-gray-50"
              onClick={() => onOfferSelect(offer.id)}
            >
              {/* Titre et date de publication */}
              <div className="mb-2 flex items-start justify-between">
                <h3 className="mr-2 flex-1 font-semibold text-gray-900 text-sm">{offer.title}</h3>
                <span className="whitespace-nowrap text-gray-500 text-xs">
                  {getDaysAgo(offer.createdAt, tu)}
                </span>
              </div>

              {/* Localisation et temps de trajet */}
              <div className="mb-3 flex items-center gap-2 text-gray-600">
                <MapPin className="h-3 w-3" />
                <span className="text-xs">{formatAddress(offer.workLocation, ta)}</span>
                <span className="text-gray-400 text-xs">•</span>
                <span className="font-medium text-blue-600 text-xs">{getTravelTime(offer)}</span>
              </div>

              {/* Tags pour contrat et salaire */}
              <div className="mb-3 flex flex-wrap gap-2">
                <Badge className="bg-gray-100 px-3 py-1.5 text-gray-800 text-xs">
                  {offer.contractType || t("OffersList.contract_default")}
                </Badge>
                {offer.experienceRequired && (
                  <Badge className="bg-gray-100 px-3 py-1.5 text-gray-800 text-xs">
                    Expérience requise: {offer.experienceRequired} ans
                  </Badge>
                )}
              </div>

              {/* Description tronquée */}
              <p className="mb-3 line-clamp-2 text-gray-600 text-xs">
                {offer.description || t("OffersList.no_description")}
              </p>

              <div className="flex justify-end gap-2">
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(getOfferPublicUrl(offer));
                  }}
                >
                  {t("OffersList.view_offer")}
                </Button>
              </div>
            </div>
          ))
        )}
      </ScrollArea>
      {/* Footer vide blanc */}
      <div className="h-4 border-gray-200 border-t bg-white"></div>
    </div>
  );
}
