"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { DateField } from "@/components/forms/fields/DateField";
import { DeleteAccountDialog } from "@/components/modals/DeleteAccountDialog";
import { UpdatePasswordModal } from "@/components/modals/UpdatePasswordModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { candidateService } from "@/features/candidate/services/candidateService";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  email: z.string().email(),
  birthDate: z.string().min(1, { message: "Birth date is required" }),
  phone: z.string().min(1, { message: "Phone number is required" }),
});

export default function PersonalInfoPage() {
  const router = useRouter();
  const { toast } = useToast();
  const t = useTranslations("PersonalInfo");
  const { profile, loading } = useProfile();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      birthDate: "",
      phone: "",
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        email: profile.user?.email || "",
        birthDate: profile?.birthDate
          ? new Date(profile.birthDate).toISOString().split("T")[0]
          : new Date().toISOString().split("T")[0],
        phone: profile.phone || "",
      });
    }
  }, [profile, form]);

  const [isSaving, setIsSaving] = useState(false);
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);

  const handleModifyInfo = async (values: z.infer<typeof formSchema>) => {
    setIsSaving(true);
    try {
      await candidateService.updateCandidate(values.email, values.phone, values.birthDate);

      // check if values.email is changed
      if (values.email !== profile?.user?.email) {
        toast({
          title: t("toast.email_change.title"),
          description: t("toast.email_change.description"),
        });
      }
      toast({
        title: t("toast.success.title"),
        description: t("toast.success.description"),
      });
    } catch (_error) {
      toast({
        title: t("toast.error.title"),
        description: t("toast.error.description"),
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="h-full p-3 md:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header avec bouton retour */}
        <div className="mb-4 flex items-center gap-2 md:mb-8 md:gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="flex-shrink-0 hover:bg-gray-100"
            style={{ borderRadius: "16px" }}
          >
            <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
          </Button>
          <div className="min-w-0">
            <h1 className="changa-one truncate font-bold text-2xl text-gray-900 md:text-4xl lg:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-0.5 truncate text-gray-600 text-xs md:mt-1 md:text-base">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Contenu principal */}
        <Card>
          <CardContent className="p-4 md:p-8">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-gray-600">{t("loading")}</div>
              </div>
            ) : (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(handleModifyInfo)}
                  className="space-y-4 md:space-y-8"
                >
                  {/* Informations personnelles */}
                  <div className="space-y-3 md:space-y-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold text-base text-gray-900 md:text-lg">
                            {t("email")}*
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              {...field}
                              className="w-full text-sm md:text-base"
                              style={{ borderRadius: "16px" }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="birthDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold text-base text-gray-900 md:text-lg">
                            {t("birth_date")}*
                          </FormLabel>
                          <FormControl>
                            <DateField
                              name={field.name}
                              label={null}
                              value={field.value}
                              onChange={field.onChange}
                              error={null}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold text-base text-gray-900 md:text-lg">
                            {t("phone")}*
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              {...field}
                              className="w-full text-sm md:text-base"
                              style={{ borderRadius: "16px" }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Boutons d'action */}
                  <div className="flex flex-col items-start gap-2 pt-4 md:gap-4 md:pt-6">
                    <Button
                      type="submit"
                      disabled={isSaving || loading}
                      variant="yellowBlack"
                      className="w-full text-sm md:w-auto md:text-base"
                    >
                      {isSaving ? t("save_in_progress") : t("save_button")}
                    </Button>

                    <Button
                      type="button"
                      onClick={() => setIsPasswordDialogOpen(true)}
                      variant="ghost"
                      style={{ borderRadius: "16px" }}
                      className="!h-10 md:!h-auto w-full text-sm md:w-auto md:text-base"
                      disabled={loading}
                    >
                      {t("change_password")}
                    </Button>

                    <DeleteAccountDialog />
                  </div>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>

        {/* Dialog de changement de mot de passe */}
        <UpdatePasswordModal open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen} />
      </div>
    </div>
  );
}
