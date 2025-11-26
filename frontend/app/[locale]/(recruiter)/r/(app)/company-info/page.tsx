"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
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
import { recruiterService } from "@/features/recruiter/services/recruiterService";
import { useToast } from "@/hooks/use-toast";

export default function CompanyInfoPage() {
  const router = useRouter();
  const t = useTranslations("PersonalInfo");
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);

  const formSchema = z.object({
    email: z.string().email(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const { toast } = useToast();

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      await recruiterService.updateRecruiterEmail(values.email);
      toast({ title: "Success", description: "Check your email to verify the change" });
    } catch (_error) {
      toast({ title: "Error", description: "Failed to update email" });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    recruiterService.getRecruiterDetails().then((data) => {
      form.reset(data);
    });
  }, [form]);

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
              {t("company_info")}
            </h1>
            <p className="mt-0.5 truncate text-gray-600 text-xs md:mt-1 md:text-base">
              {t("company_info_subtitle")}
            </p>
          </div>
        </div>
        <Card>
          <CardContent className="space-y-4 p-4 md:p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("email")}*</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Input your email"
                          {...field}
                          className="w-full text-sm md:text-base"
                          style={{ borderRadius: "16px" }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  variant="yellowBlack"
                  className="w-full text-sm md:w-auto md:text-base"
                >
                  {t("update_email")}
                </Button>
              </form>
            </Form>
            <div className="flex flex-col items-start space-y-4">
              <Button
                onClick={() => setIsPasswordDialogOpen(true)}
                variant="ghost"
                style={{ borderRadius: "16px" }}
                className="!h-10 md:!h-auto w-full text-sm md:w-auto md:text-base"
              >
                {t("change_password")}
              </Button>
              <DeleteAccountDialog />
            </div>
          </CardContent>
        </Card>
        <UpdatePasswordModal open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen} />
      </div>
    </div>
  );
}
