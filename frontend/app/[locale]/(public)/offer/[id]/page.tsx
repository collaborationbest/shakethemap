"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { OfferPublicPage } from "@/features/offer/components/OfferPublicPage";
import { offerService } from "@/features/offer/services/offerService";
import type { OfferPublic } from "@/features/offer/types/offer-public";

export default function OfferPage() {
  const t = useTranslations("OfferPage");
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [offer, setOffer] = useState<OfferPublic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shouldOpenModal, setShouldOpenModal] = useState(false);

  useEffect(() => {
    async function loadOffer() {
      try {
        if (params.id && typeof params.id === "string") {
          const offer = await offerService.getPublicOffer(params.id);
          setOffer(offer);
        }
      } catch (_err) {
        setError("Erreur lors du chargement de l'offre");
      } finally {
        setLoading(false);
      }
    }

    loadOffer();
  }, [params.id]);

  // Check if URL contains redirect=complete-profile-2 parameter
  useEffect(() => {
    if (user && offer) {
      const redirectParam = searchParams.get("action");
      if (redirectParam === "open-modal") {
        // Open the application modal
        setShouldOpenModal(true);
      }
    }
  }, [user, offer, searchParams]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 font-bold text-2xl text-gray-900">{t("not_found_title")}</h1>
          <p className="mb-8 text-gray-600">{error}</p>
          <Button onClick={() => router.back()}>{t("back")}</Button>
        </div>
      </div>
    );
  }

  return (
    <OfferPublicPage
      offer={offer}
      offerId={params.id as string}
      shouldOpenModal={shouldOpenModal}
      loading={loading}
    />
  );
}
