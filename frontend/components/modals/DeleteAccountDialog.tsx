"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { authService } from "@/features/auth";
import { recruiterService } from "@/features/recruiter/services/recruiterService";
import { useToast } from "@/hooks/use-toast";

export const DeleteAccountDialog = () => {
  const t = useTranslations("PersonalInfo");
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteAccount = async () => {
    setIsLoading(true);
    try {
      await recruiterService.deleteAccount();
      toast({ title: "Success", description: "Your account will be deleted in 24 hours" });
      //   logout
      await authService.logout();
      window.location.href = "/";
    } catch (_error) {
      toast({ title: "Error", description: "Failed to delete account" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          className="!h-10 md:!h-auto w-full text-red-600 text-sm md:w-auto md:text-base"
        >
          {t("delete_account")}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("delete_account_confirm_title")}</AlertDialogTitle>
          <AlertDialogDescription>{t("delete_account_confirm_description")}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDeleteAccount} disabled={isLoading}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
