import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import useApplication from "../hooks/useApplication";

const ConfirmDeleteApplication = ({
  applicationId,
  offerId,
  disabled,
}: {
  applicationId: string;
  offerId: string;
  disabled: boolean;
}) => {
  const { handleDeleteApplication } = useApplication();
  const t = useTranslations("application");
  const [message, setMessage] = useState<string>(t("table.actions.delete.default"));

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="border-2 border-red-200 bg-white text-red-600 hover:bg-red-50"
          style={{ borderRadius: "16px" }}
          disabled={disabled}
        >
          <Trash2 className="mr-1 h-3 w-3" />
          {t("table.actions.delete.title")}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("table.actions.delete.confirm")}</AlertDialogTitle>
        </AlertDialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="recruiter-message">{t("table.actions.delete.label")}</Label>
            <Textarea
              id="recruiter-message"
              defaultValue={t("table.actions.delete.default")}
              rows={5}
              onChange={(e) => setMessage(e.target.value)}
              value={message}
            />
          </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
          <AlertDialogAction
            disabled={!message}
            onClick={() => handleDeleteApplication(applicationId, offerId, message)}
          >
            {t("confirm")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmDeleteApplication;
