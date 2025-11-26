"use client";

import { User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { applicationService } from "@/features/application/services/applicationService";
import { useProfile } from "@/features/profile/hooks/useProfile";

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  offerId: string;
  offerTitle: string;
  companyName: string;
}

export function ApplicationModal({
  isOpen,
  onClose,
  offerId,
  offerTitle,
  companyName,
}: ApplicationModalProps) {
  const router = useRouter();
  const t = useTranslations("OfferPage");
  const { profile } = useProfile();
  const [firstMessage, setfirstMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    console.log(profile);
    if (!profile?.id) {
      toast.error(t("application.profile_not_found"));
      return;
    }

    setIsSubmitting(true);

    try {
      await applicationService.createApplication({
        offerId: offerId,
        firstMessage: firstMessage.trim() || undefined,
      });

      // Fermer le modal et rediriger vers les messages
      onClose();
      router.push("/chat");
    } catch (error) {
      console.error("Error creating application:", error);
      alert(t("application.submit_error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Si le modal est fermé, ne rien afficher
  if (!isOpen) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="overflow-hidden p-0 sm:max-w-[500px]">
        {/* En-tête */}
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="text-center font-semibold text-xl">
            {t("application.title")}
          </DialogTitle>
          <div className="mt-2 text-center text-gray-600 text-sm">
            <span className="font-medium">{offerTitle}</span>
            <span className="text-gray-400"> {t("application.at")} </span>
            <span className="font-medium">{companyName}</span>
          </div>
        </DialogHeader>

        <div className="space-y-6 px-6 pb-6">
          {/* Rappel du profil utilisateur */}
          {!profile ? (
            <div className="rounded-lg bg-gray-50 p-4">
              <div className="flex items-center justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-gray-900 border-b-2"></div>
              </div>
            </div>
          ) : profile ? (
            <div className="rounded-lg bg-gray-50 p-4">
              <h3 className="mb-3 flex items-center gap-2 font-medium text-gray-900 text-sm">
                <User className="h-4 w-4" />
                {t("application.your_profile")}
              </h3>

              <div className="flex items-start gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={undefined}
                    alt={`${profile.firstName || ""} ${profile.lastName || ""}`}
                  />
                  <AvatarFallback>
                    {profile.firstName?.[0] || "U"}
                    {profile.lastName?.[0] || ""}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <h4 className="font-medium text-gray-900">
                      {profile.firstName} {profile.lastName}
                    </h4>
                  </div>

                  <Badge variant="outline" className="px-2 py-0.5 text-xs">
                    {t("application.employee_badge")}
                  </Badge>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-center text-red-600 text-sm">
                {t("application.profile_load_error")}
              </p>
            </div>
          )}

          {/* Message personnalisé */}
          <div className="space-y-3">
            <label htmlFor="firstMessage" className="font-medium text-gray-900 text-sm">
              {t("application.custom_message_label")}
            </label>
            <Textarea
              id="firstMessage"
              value={firstMessage}
              onChange={(e) => setfirstMessage(e.target.value)}
              placeholder={t("application.custom_message_placeholder")}
              className="min-h-[120px] resize-none"
              maxLength={1000}
            />
            <div className="text-right text-gray-500 text-xs">
              {firstMessage.length}/1000 {t("application.characters")}
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1" disabled={isSubmitting}>
              {t("application.cancel")}
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 bg-black text-white hover:bg-gray-800"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-white border-b-2"></div>
                  {t("application.sending")}
                </div>
              ) : (
                t("application.submit")
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
