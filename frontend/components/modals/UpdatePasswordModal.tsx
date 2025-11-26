"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { recruiterService } from "../../features/recruiter/services/recruiterService";

interface UpdatePasswordModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const UpdatePasswordModal = ({ open, onOpenChange }: UpdatePasswordModalProps) => {
  const t = useTranslations("PersonalInfo");
  const { toast } = useToast();
  const [isPasswordSaving, setIsPasswordSaving] = useState(false);

  const formSchema = z
    .object({
      currentPassword: z.string().min(1, {
        message: t("fill_current_password"),
      }),
      newPassword: z.string().min(8, {
        message: t("fill_new_password"),
      }),
      confirmPassword: z.string().min(1, {
        message: t("fill_confirm_password"),
      }),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: t("password_mismatch"),
      path: ["confirmPassword"],
    });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { reset } = form;

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsPasswordSaving(true);
    try {
      const res = await recruiterService.updatePassword(values.currentPassword, values.newPassword);
      if (res) {
        toast({
          title: t("success_password_update_title"),
          description: t("success_password_update_description"),
        });
      }
      reset();
      onOpenChange(false);
    } catch (_error) {
      toast({
        title: t("error_update_password_title"),
        description: t("error_update_password_description"),
        variant: "destructive",
      });
    } finally {
      setIsPasswordSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent style={{ borderRadius: "16px" }} className="w-[90vw] max-w-md">
        <DialogHeader>
          <DialogTitle className="font-semibold text-gray-900 text-xl md:text-2xl">
            {t("change_password")}
          </DialogTitle>
          <DialogDescription className="text-xs md:text-sm">
            {t("change_password")}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-3 py-3 md:space-y-4 md:py-4"
          >
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-gray-900 text-sm md:text-base">
                    {t("current_password")}*
                  </FormLabel>
                  <FormControl>
                    <Input type="password" className="text-sm md:text-base" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-gray-900 text-sm md:text-base">
                    {t("new_password")}*
                  </FormLabel>
                  <FormControl>
                    <Input type="password" className="text-sm md:text-base" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-gray-900 text-sm md:text-base">
                    {t("confirm_password")}*
                  </FormLabel>
                  <FormControl>
                    <Input type="password" className="text-sm md:text-base" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="flex-col gap-2 pt-4 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="w-full text-sm sm:w-auto md:text-base"
              >
                {t("cancel")}
              </Button>
              <Button
                type="submit"
                disabled={isPasswordSaving}
                className="w-full text-sm sm:w-auto md:text-base"
              >
                {isPasswordSaving ? t("save_in_progress") : t("save_button")}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
