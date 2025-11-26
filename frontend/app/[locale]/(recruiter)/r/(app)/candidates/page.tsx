"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { profileService } from "@/features/profile/services/profileService";
import type { PublicProfile } from "@/features/profile/types/public-profile";
import { getPublicCandidateUrl } from "@/features/profile/utils/get-public-candidate-url";
import { toastInfo } from "@/hooks/use-toast";

export default function CandidatesPage() {
  const router = useRouter();
  const [candidates, setCandidates] = useState<PublicProfile[]>([]);

  useEffect(() => {
    const fetchCandidates = async () => {
      const candidates = await profileService.getCandidatesNearMe();
      setCandidates(candidates);
    };
    fetchCandidates();
  }, []);

  const handleContactCandidate = (candidateName: string) => {
    console.log(`Contacter ${candidateName}`);
    toastInfo("Coming soon", "This feature is not available yet");
    // Rediriger vers la messagerie ou ouvrir une modal de contact
  };

  const handleViewProfile = (profile: PublicProfile) => {
    if (!profile) return;
    router.push(`/people/${getPublicCandidateUrl(profile)}`);
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header avec bouton retour */}
        <div className="mb-8 flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100"
            style={{ borderRadius: "16px" }}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="changa-one font-bold text-gray-900" style={{ fontSize: "56px" }}>
              Candidats à proximité
            </h1>
            <p className="mt-1 text-gray-600">
              {candidates.length} profils correspondent à votre recherche
            </p>
          </div>
        </div>

        {/* Contenu principal */}
        <Card>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {/* Widget Map - 1/3 de la largeur */}
              <div className="lg:col-span-1">
                <div className="h-[500px] overflow-hidden" style={{ borderRadius: "32px" }}>
                  <div className="relative h-full p-0">
                    {/* Texte en haut à gauche */}
                    <div className="absolute top-6 left-6 z-10">
                      <h3 className="font-bold text-gray-900 text-lg">Mes alentours</h3>
                      <p className="text-gray-700 text-sm">
                        {candidates.length} profils correspondent à votre offre !
                      </p>
                    </div>

                    {/* Carte de Paris */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ borderRadius: "32px" }}
                    >
                      <img
                        src="/map-paris.png"
                        alt="Carte de Paris"
                        className="h-full w-full object-cover"
                        style={{ borderRadius: "32px" }}
                      />

                      {/* Filtre jaune avec trou circulaire */}
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: `radial-gradient(circle at center, transparent 140px, rgba(255, 237, 0, 0.9) 140px)`,
                          borderRadius: "32px",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Liste des candidats - 2/3 de la largeur */}
              <div className="lg:col-span-2">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {candidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="border border-gray-200 p-6 transition-shadow duration-300 hover:shadow-md"
                      style={{ borderRadius: "24px" }}
                    >
                      <div className="flex flex-col items-center space-y-4 text-center">
                        {/* Photo de profil */}
                        <Avatar className="h-48 w-48 flex-shrink-0">
                          <AvatarImage
                            src={
                              candidate.picture
                                ? `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${candidate.picture}`
                                : undefined
                            }
                            alt={`${candidate.firstName} ${candidate.lastName}`}
                          />
                          <AvatarFallback className="font-bold text-6xl">
                            {candidate.firstName?.[0]}
                            {candidate.lastName?.[0]}
                          </AvatarFallback>
                        </Avatar>

                        {/* Description */}
                        <div>
                          <p className="font-medium text-gray-700">{candidate.publicDescription}</p>
                        </div>

                        {/* Boutons d'action */}
                        <div className="flex w-full flex-col gap-3">
                          <Button onClick={() => handleContactCandidate(candidate.id)}>
                            Contacter {candidate.firstName}
                          </Button>

                          <Button onClick={() => handleViewProfile(candidate)} variant="outline">
                            Voir le profil
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
