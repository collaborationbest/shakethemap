"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";

interface MobileSearchHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function MobileSearchHeader({ searchQuery, onSearchChange }: MobileSearchHeaderProps) {
  const t = useTranslations("MapFilters");
  return (
    <div className="mx-4 mt-4">
      <div className="relative rounded-xl border-2 border-[#FFED00] bg-white shadow-lg">
        <Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-gray-600" />
        <Input
          type="text"
          placeholder={t("jobs")}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-xl border-0 bg-transparent py-3 pr-4 pl-10 text-base text-gray-800 placeholder-gray-600 focus:outline-none"
        />
      </div>
    </div>
  );
}
