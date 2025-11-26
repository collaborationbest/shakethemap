"use client";

import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";

interface DesktopSearchHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function DesktopSearchHeader({ searchQuery, onSearchChange }: DesktopSearchHeaderProps) {
  const t = useTranslations("MapFilters");
  return (
    <div className="h-16 border-gray-200 border-b" style={{ backgroundColor: "#FFED00" }}>
      <div className="flex h-full items-center gap-2 p-2 shadow-lg">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder={t("jobs")}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border-0 bg-white py-3 pr-4 pl-10 text-gray-800 placeholder-gray-600 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
