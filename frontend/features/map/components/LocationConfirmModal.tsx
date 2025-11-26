// components/map/LocationConfirmModal.tsx
"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

interface UserLocation {
  lat: number;
  lng: number;
}

interface LocationConfirmModalProps {
  isVisible: boolean;
  tempLocation: UserLocation | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function LocationConfirmModal({
  isVisible,
  tempLocation,
  onConfirm,
  onCancel,
}: LocationConfirmModalProps) {
  const t = useTranslations("MapPage");
  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 z-[2000] flex items-center justify-center bg-black bg-opacity-50">
      <div className="m-4 w-full max-w-sm rounded-lg bg-white p-6 shadow-xl">
        <div className="text-center">
          <h3 className="mb-2 font-medium text-gray-900 text-lg">
            {t("LocationConfirmModal.title")}
          </h3>
          <p className="mb-6 text-gray-500 text-sm">{t("LocationConfirmModal.description")}</p>
          {tempLocation && (
            <p className="mb-6 text-gray-400 text-xs">
              {tempLocation.lat.toFixed(4)}, {tempLocation.lng.toFixed(4)}
            </p>
          )}
          <div className="flex gap-3">
            <Button onClick={onCancel} variant="outline" className="flex-1">
              {t("LocationConfirmModal.cancel")}
            </Button>
            <Button
              onClick={onConfirm}
              className="flex-1"
              style={{
                backgroundColor: "transparent",
                border: "2px solid #FFED00",
                color: "#FFED00",
              }}
            >
              {t("LocationConfirmModal.confirm")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
