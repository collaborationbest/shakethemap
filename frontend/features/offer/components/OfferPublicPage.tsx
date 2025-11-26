"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ApplicationModal } from "@/features/application/components/ApplicationModal";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { StaticMapPreview } from "@/features/map/components/StaticMapPreview";
import { formatAddress } from "@/features/map/utils/map-utils";
import {
  type ContractType,
  type LanguageLevel,
  type LicenseType,
  MissionStartType,
  type WorkTimeType,
} from "@/features/offer/types/enums";
import {
  CONTRACT_TYPE_LABELS,
  LANGUAGE_LEVEL_LABELS,
  LICENSE_TYPE_LABELS,
  WORK_TIME_TYPE_LABELS,
} from "@/features/offer/types/labels";
import type { OfferPublic } from "@/features/offer/types/offer-public";
import { isComplete } from "@/features/profile/api/is-complete";

interface OfferPublicProps {
  offer: OfferPublic | null;
  offerId: string;
  shouldOpenModal?: boolean;
  loading?: boolean;
}

export function OfferPublicPage({
  offer,
  offerId,
  shouldOpenModal = false,
  loading = false,
}: OfferPublicProps) {
  const t = useTranslations("OfferPage");
  const tc = useTranslations("formatAddress");
  const router = useRouter();
  const { user } = useAuth();
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(shouldOpenModal);

  // Synchroniser le state quand shouldOpenModal change (ex: paramètre URL)
  useEffect(() => {
    if (shouldOpenModal) {
      setIsApplicationModalOpen(true);
    }
  }, [shouldOpenModal]);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const logo = offer?.companyLogo;
  const companyLogoSrc =
    typeof logo === "string" && logo.trim() !== ""
      ? logo.startsWith("http://") || logo.startsWith("https://")
        ? logo
        : `${apiUrl.replace(/\/$/, "")}/${logo.replace(/^\//, "")}`
      : undefined;

  const handleApply = async () => {
    if (!user) {
      router.push(`/register/employee?redirect=${offerId}`);
      return;
    }

    try {
      // Vérifier si le profil est complet
      const profileComplete = await isComplete();

      if (!profileComplete) {
        router.push(`/complete-profile-2?redirect=${offerId}`);
      } else {
        setIsApplicationModalOpen(true);
      }
    } catch (error) {
      console.error("Error checking profile completion:", error);
      // En cas d'erreur, rediriger vers le remplissage du profil par sécurité
    }
  };

  return (
    <div className="min-h-screen">
      {/* Contenu principal */}
      <div className="mx-auto max-w-7xl px-4 py-4 sm:py-8">
        {/* Layout deux cartes côte à côte */}
        <div className="flex flex-col gap-6 md:flex-row">
          {/* Card 1 : Description de l'offre */}
          <Card className="w-full md:w-3/4">
            <CardContent className="p-4 sm:p-6">
              <div className="space-y-8">
                {/* Titre avec bordure */}
                <div className="pb-6" style={{ borderBottom: "1px solid #FFFFFF" }}>
                  {loading ? (
                    <Skeleton className="h-10 w-3/4" />
                  ) : (
                    <h1 className="font-bold text-3xl text-gray-900">{offer?.title}</h1>
                  )}
                </div>

                {/* Description du poste */}
                <section>
                  <h2 className="mb-4 font-bold text-2xl">{t("description_title")}</h2>
                  {loading ? (
                    <div className="space-y-4">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="mt-6 h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                      <Skeleton className="mt-6 h-4 w-1/2" />
                    </div>
                  ) : (
                    <div className="prose prose-gray max-w-none">
                      {offer?.description ? (
                        offer.description.split("\n\n").map((paragraph, index) => (
                          <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                            {paragraph}
                          </p>
                        ))
                      ) : (
                        <p className="mb-4 text-gray-700 leading-relaxed">
                          Description non disponible.
                        </p>
                      )}
                      <div className="mt-6 space-y-2">
                        <p className="text-gray-600 text-sm">
                          <strong>{t("location_label")}</strong>{" "}
                          {formatAddress(offer?.workLocation, tc) || t("address_not_specified")}
                        </p>
                        {offer?.missionStartDate &&
                          offer.missionStartType === MissionStartType.SPECIFIC_DATE && (
                            <p className="text-gray-600 text-sm">
                              <strong>Date de début:</strong>{" "}
                              {new Date(offer.missionStartDate).toLocaleDateString("fr-FR")}
                            </p>
                          )}
                        {offer?.missionStartType === MissionStartType.IMMEDIATE && (
                          <p className="text-gray-600 text-sm">
                            <strong>Date de début:</strong> Immédiat
                          </p>
                        )}
                      </div>
                      <p className="mt-6 font-medium text-gray-500 text-sm">
                        {t("published_label", {
                          date: new Date(offer?.createdAt || new Date()).toLocaleDateString(
                            "fr-FR",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            },
                          ),
                        })}
                      </p>
                    </div>
                  )}
                </section>

                {/* Bouton de candidature - Caché pour les recruteurs */}
                {user?.role !== "pro" && (
                  <div className="pt-6">
                    {loading ? (
                      <Skeleton className="h-12 w-40" />
                    ) : (
                      <Button
                        onClick={handleApply}
                        style={{
                          backgroundColor: "#FFED00",
                          borderRadius: "12px",
                        }}
                      >
                        {t("apply")}
                        <Image
                          src="/icon-arrow-right.svg"
                          alt={`Logo ${offer?.companyName}`}
                          width={16}
                          height={16}
                          className="ml-4 object-contain"
                        />
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Card 2 : Informations entreprise */}
          <Card className="w-full bg-gray-100 md:w-1/4">
            <CardContent className="p-4 sm:p-8">
              {loading ? (
                <div className="space-y-6">
                  <Skeleton className="h-7 w-3/4" />
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-32 w-32 rounded-full" />
                    <Skeleton className="h-6 w-24" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-[120px] w-full rounded-lg" />
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Titre */}
                  <h2 className="font-bold text-2xl text-gray-900">{t("company_info_title")}</h2>

                  {/* Image + nom de l'entreprise */}
                  <div className="flex items-center gap-4">
                    {companyLogoSrc && (
                      <Image
                        src={companyLogoSrc}
                        alt={`Logo ${offer?.companyName}`}
                        width={100}
                        height={100}
                        className="object-contain"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{offer?.companyName}</h3>
                    </div>
                  </div>

                  {/* Adresse de l'entreprise */}
                  <div className="ml-8 flex items-start gap-3">
                    <Image
                      src="/icon-pin-map.svg"
                      alt={`Logo ${offer?.companyName}`}
                      width={12}
                      height={12}
                      className="object-contain"
                    />

                    <p className="text-gray-700">
                      {formatAddress(offer?.companyAddress, tc) || t("address_not_specified")}
                    </p>
                  </div>

                  {/* SIRET / Site web sur la même ligne */}
                  {(offer?.companyRegistrationNumber || offer?.companyWebsite) && (
                    <div className="ml-8 flex items-center gap-2 text-sm">
                      {offer?.companyRegistrationNumber && (
                        <span className="text-gray-700">
                          <span className="text-gray-600">SIRET : </span>
                          {offer.companyRegistrationNumber}
                        </span>
                      )}
                      {offer?.companyRegistrationNumber && offer?.companyWebsite && (
                        <span className="text-gray-400">/</span>
                      )}
                      {offer?.companyWebsite && (
                        <a
                          href={offer.companyWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {offer.companyWebsite}
                        </a>
                      )}
                    </div>
                  )}
                  {(() => {
                    // Récupérer les coordonnées de l'offre depuis workLocation et les convertir en number
                    const lat = Number(offer?.workLocation?.lat) || 48.8566;
                    const lng = Number(offer?.workLocation?.long) || 2.3522;
                    // Récupérer le premier secteur de l'offre pour afficher l'octoid correspondant
                    const sectorId = offer?.sectors?.[0];
                    console.log("[OfferPublicPage] Sector ID:", sectorId);

                    return (
                      <div
                        className="group relative cursor-pointer overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
                        style={{
                          height: "180px",
                          borderRadius: "32px",
                        }}
                        onClick={() => router.push(`/map?lat=${lat}&lng=${lng}`)}
                      >
                        {/* Carte statique assemblée depuis les tuiles Stadia Maps */}
                        <StaticMapPreview
                          lat={lat}
                          lng={lng}
                          zoom={11}
                          width={800}
                          height={180}
                          className="w-full"
                          style={{ borderRadius: "32px" }}
                          sectorId={sectorId}
                        />

                        {/* Overlay sombre au survol */}
                        <div className="absolute inset-0 bg-black opacity-0 transition-opacity duration-300 group-hover:opacity-20" />

                        {/* Bouton visible au survol */}
                        <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {/** biome-ignore lint/a11y/useButtonType: <> */}
                          <button className="flex items-center gap-2 rounded-lg border border-black bg-white px-4 py-2 font-medium text-black text-sm transition-transform duration-300 hover:scale-105 hover:bg-gray-50">
                            {t("view_on_map")}
                            <Image
                              src="/icon-map.svg"
                              alt="Icône carte"
                              width={16}
                              height={16}
                              className="object-contain"
                            />
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Section Conditions de travail */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-2xl">Conditions de travail</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <Skeleton className="mb-2 h-4 w-32" />
                  <Skeleton className="h-6 w-24" />
                </div>
                <div>
                  <Skeleton className="mb-2 h-4 w-32" />
                  <Skeleton className="h-6 w-32" />
                </div>
                <div>
                  <Skeleton className="mb-2 h-4 w-32" />
                  <Skeleton className="h-6 w-28" />
                </div>
                <div>
                  <Skeleton className="mb-2 h-4 w-32" />
                  <Skeleton className="h-6 w-36" />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <p className="mb-1 font-semibold text-gray-600 text-sm">Type de contrat</p>
                  <Badge variant="secondary" className="text-sm">
                    {CONTRACT_TYPE_LABELS[offer?.contractType as ContractType]}
                  </Badge>
                </div>

                <div>
                  <p className="mb-1 font-semibold text-gray-600 text-sm">Temps de travail</p>
                  <Badge variant="secondary" className="text-sm">
                    {WORK_TIME_TYPE_LABELS[offer?.workTimeType as WorkTimeType]}
                    {offer?.hoursPerWeek && ` (${offer.hoursPerWeek}h/semaine)`}
                  </Badge>
                </div>

                <div>
                  <p className="mb-1 font-semibold text-gray-600 text-sm">Expérience requise</p>
                  <Badge variant="secondary" className="text-sm">
                    {offer?.experienceRequired} ans d'expérience demandées
                  </Badge>
                </div>

                {offer && offer.numberOfPositions > 1 && (
                  <div>
                    <p className="mb-1 font-semibold text-gray-600 text-sm">Nombre de postes</p>
                    <p className="text-gray-700">{offer.numberOfPositions} postes disponibles</p>
                  </div>
                )}

                {offer?.missionStartDate && (
                  <div>
                    <p className="mb-1 font-semibold text-gray-600 text-sm">Date de début</p>
                    <p className="text-gray-700">
                      {new Date(offer.missionStartDate).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                )}

                {offer?.parentalLeaveReplacement && (
                  <div>
                    <p className="mb-1 font-semibold text-gray-600 text-sm">Remplacement</p>
                    <Badge variant="outline" className="text-sm">
                      Remplacement congé parental
                    </Badge>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section Compétences et qualifications */}
        {(loading ||
          offer?.qualifications ||
          offer?.training ||
          offer?.certifications ||
          (offer?.licenses?.length && offer?.licenses?.length > 0) ||
          offer?.vehicleRequired) && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-2xl">Compétences et qualifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {loading ? (
                <div className="space-y-6">
                  <div>
                    <Skeleton className="mb-2 h-6 w-32" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                  <div>
                    <Skeleton className="mb-2 h-6 w-32" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                  <div>
                    <Skeleton className="mb-2 h-6 w-24" />
                    <div className="flex gap-2">
                      <Skeleton className="h-6 w-20" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {offer?.qualifications && (
                    <div>
                      <h3 className="mb-2 font-semibold text-gray-900 text-lg">Qualifications</h3>
                      <div className="prose prose-gray max-w-none">
                        {offer.qualifications.split("\n\n").map((paragraph, index) => (
                          <p key={index} className="mb-2 text-gray-700 leading-relaxed">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {offer?.training && (
                    <div>
                      <h3 className="mb-2 font-semibold text-gray-900 text-lg">
                        Formation requise
                      </h3>
                      <div className="prose prose-gray max-w-none">
                        {offer.training.split("\n\n").map((paragraph, index) => (
                          <p key={index} className="mb-2 text-gray-700 leading-relaxed">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {offer?.certifications && (
                    <div>
                      <h3 className="mb-2 font-semibold text-gray-900 text-lg">Certifications</h3>
                      <div className="prose prose-gray max-w-none">
                        {offer.certifications.split("\n\n").map((paragraph, index) => (
                          <p key={index} className="mb-2 text-gray-700 leading-relaxed">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {offer?.licenses && offer.licenses.length > 0 && (
                    <div>
                      <h3 className="mb-2 font-semibold text-gray-900 text-lg">Permis requis</h3>
                      <div className="flex flex-wrap gap-2">
                        {offer.licenses.map((license, index) => (
                          <Badge key={index} variant="outline">
                            {LICENSE_TYPE_LABELS[license as LicenseType]}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {offer?.vehicleRequired && (
                    <div>
                      <Badge variant="secondary" className="text-sm">
                        ✓ Véhicule personnel requis
                      </Badge>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        )}

        {/* Section Langues */}
        {(loading ||
          offer?.luxembourgishLevel !== "NA" ||
          offer?.germanLevel !== "NA" ||
          offer?.frenchLevel !== "NA" ||
          offer?.englishLevel !== "NA" ||
          offer?.otherLanguages) && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-2xl">Langues requises</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {offer?.luxembourgishLevel !== "NA" && (
                      <div className="flex items-center gap-3">
                        <span className="min-w-[120px] font-medium text-gray-700">
                          Luxembourgeois
                        </span>
                        <Badge variant="secondary">
                          Niveau {LANGUAGE_LEVEL_LABELS[offer?.luxembourgishLevel as LanguageLevel]}
                        </Badge>
                      </div>
                    )}

                    {offer?.germanLevel !== "NA" && (
                      <div className="flex items-center gap-3">
                        <span className="min-w-[120px] font-medium text-gray-700">Allemand</span>
                        <Badge variant="secondary">
                          Niveau {LANGUAGE_LEVEL_LABELS[offer?.germanLevel as LanguageLevel]}
                        </Badge>
                      </div>
                    )}

                    {offer?.frenchLevel !== "NA" && (
                      <div className="flex items-center gap-3">
                        <span className="min-w-[120px] font-medium text-gray-700">Français</span>
                        <Badge variant="secondary">
                          Niveau {LANGUAGE_LEVEL_LABELS[offer?.frenchLevel as LanguageLevel]}
                        </Badge>
                      </div>
                    )}

                    {offer?.englishLevel !== "NA" && (
                      <div className="flex items-center gap-3">
                        <span className="min-w-[120px] font-medium text-gray-700">Anglais</span>
                        <Badge variant="secondary">
                          Niveau {LANGUAGE_LEVEL_LABELS[offer?.englishLevel as LanguageLevel]}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {offer?.otherLanguages && (
                    <div className="mt-4 border-t pt-4">
                      <p className="mb-1 font-semibold text-gray-600 text-sm">Autres langues</p>
                      <p className="text-gray-700">{offer?.otherLanguages}</p>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        )}

        {/* Section Remarques */}
        {(loading || offer?.remarks) && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-2xl">Remarques</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ) : (
                <div className="prose prose-gray max-w-none">
                  {offer?.remarks?.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Modal de candidature */}
      {!loading && offer && (
        <ApplicationModal
          isOpen={isApplicationModalOpen}
          onClose={() => setIsApplicationModalOpen(false)}
          offerId={offer.id}
          offerTitle={offer.title}
          companyName={offer.companyName}
        />
      )}
    </div>
  );
}
