"use client";

import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { offerService } from "@/features/offer/services/offerService";
import type { Offer } from "@/features/offer/types/offer";
import { getOfferPublicUrl } from "../utils";

export function OffersWidget() {
  const [offers, setOffers] = useState<Offer[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = useTranslations("RecruiterDashboard");
  const router = useRouter();

  useEffect(() => {
    const loadOffers = async () => {
      try {
        setLoading(true);
        const myOffers = await offerService.getMyOffers();
        setOffers(myOffers);
      } catch (err: any) {
        console.error("Error loading offers:", err);
        setError(err.message || t("offers.error_title"));
      } finally {
        setLoading(false);
      }
    };

    loadOffers();
  }, []);

  const gotoOffer = (offer: Offer) => {
    router.push(getOfferPublicUrl(offer));
  };

  const getOfferSubtitle = (offer: Offer) => {
    const parts = [];
    if (offer.companyAddress?.line1 || offer.companyAddress?.postcode) {
      const location = [offer.companyAddress?.postcode, offer.companyAddress?.line1]
        .filter(Boolean)
        .join(" ");
      parts.push(location);
    }
    return parts.join(" - ") || t("offers.no_information");
  };

  const handleSeeMoreOffers = () => {
    router.push("/r/offers");
  };
  const handleCreateOffer = () => {
    router.push("/r/create-offer");
  };

  return (
    <Card className="h-auto md:h-[280px]">
      <CardHeader className="px-4 md:px-6">
        <CardTitle className="flex items-center justify-between gap-2 text-base md:text-xl">
          <span className="min-w-0 truncate text-left">{t("offers.title")}</span>
          <Button
            variant="default"
            size="sm"
            className="flex-shrink-0 whitespace-nowrap text-xs md:h-auto md:px-6 md:py-3 md:text-sm"
            onClick={handleCreateOffer}
          >
            {t("offers.create_offer")}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <ScrollArea className="h-auto max-h-[300px] px-4 md:h-[180px] md:px-6">
          <div className="space-y-4">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-gray-900 border-b-2"></div>
              </div>
            ) : error ? (
              <div className="py-8 text-center text-red-600">{error}</div>
            ) : !offers || offers.length === 0 ? (
              <div className="py-8 text-center text-gray-500">
                <p>{t("offers.no_offers")}</p>
                <p className="mt-2 text-sm">{t("offers.create_offer_description")}</p>
              </div>
            ) : (
              offers?.slice(0, 2).map((offer) => (
                <div
                  key={offer.id}
                  className="flex flex-col gap-3 border-b bg-white p-3 md:flex-row md:items-center md:justify-between md:p-4"
                  style={{ borderBottomColor: "#ECECEC" }}
                >
                  {/* Texte à gauche */}
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm md:text-base">
                      {offer.title}
                    </h4>
                    <p className="mt-1 truncate text-gray-600 text-xs md:text-sm">
                      {getOfferSubtitle(offer)}
                    </p>
                  </div>

                  {/* Boutons à droite */}
                  <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-2 border-black bg-white text-black text-xs hover:bg-gray-50 md:text-sm"
                      style={{ borderRadius: "16px" }}
                      onClick={() => gotoOffer(offer)}
                    >
                      {t("offers.view_offer")}
                      <Eye className="ml-2 h-3 w-3 md:h-4 md:w-4" />
                    </Button>
                    <Button
                      size="sm"
                      className="border-0 bg-gray-200 text-black text-xs hover:bg-gray-300 md:text-sm"
                      style={{ borderRadius: "16px" }}
                      onClick={() => router.push(`/r/edit-offer/${offer.id}`)}
                    >
                      {t("offers.edit_offer")}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
        <div className="px-4 pt-1 md:px-6">
          <div className="text-right">
            <Button
              variant="link"
              onClick={handleSeeMoreOffers}
              className="text-black text-xs underline hover:no-underline md:text-sm"
            >
              {t("offers.see_more")}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
