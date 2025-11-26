"use client";

import { Filter, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FilterIconSVG } from "@/assets/icons/filter-icon";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

interface MapFiltersHeaderProps {
  selectedSector: string | null;
  onSectorChange: (sector: string | null) => void;
  selectedContractType: string | null;
  onContractTypeChange: (contractType: string | null) => void;
  distance: number;
  onDistanceChange: (distance: number) => void;
  selectedDate: string | null;
  onDateChange: (date: string | null) => void;
  onReset: () => void;
  isModalOpen?: boolean;
  setIsModalOpen?: (open: boolean) => void;
}

interface FilterSelectProps {
  value: string | null;
  onValueChange: (value: string | null) => void;
  placeholder: string;
  items: Array<{ id: string; title: string }>;
  className?: string;
}

function FilterSelect({ value, onValueChange, placeholder, items, className }: FilterSelectProps) {
  return (
    <div className={className}>
      <Select
        value={value || "all"}
        onValueChange={(val) => onValueChange(val === "all" ? null : val)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="z-[2000]">
          <SelectItem value="all">{placeholder}</SelectItem>
          {items.map((item) => (
            <SelectItem key={item.id} value={item.id}>
              {item.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

const FiltersContent = ({
  t,
  selectedSector,
  onSectorChange,
  selectedContractType,
  onContractTypeChange,
  selectedDate,
  onDateChange,
  distance,
  onDistanceChange,
  sectors,
  contractTypes,
  dateItems,
}: {
  t: any;
  selectedSector: string | null;
  onSectorChange: (sector: string | null) => void;
  selectedContractType: string | null;
  onContractTypeChange: (contractType: string | null) => void;
  selectedDate: string | null;
  onDateChange: (date: string | null) => void;
  distance: number;
  onDistanceChange: (distance: number) => void;
  sectors: Array<{ id: string; title: string }>;
  contractTypes: Array<{ id: string; title: string }>;
  dateItems: Array<{ id: string; title: string }>;
}) => (
  <>
    <div className="w-full">
      <Label className="mb-2 block font-medium text-gray-700 text-sm">{t("sectorLabel")}</Label>
      <FilterSelect
        value={selectedSector}
        onValueChange={onSectorChange}
        placeholder={t("sectorPlaceholder")}
        items={sectors}
      />
    </div>
    <div className="w-full">
      <Label className="mb-2 block font-medium text-gray-700 text-sm">
        {t("contractTypeLabel")}
      </Label>
      <FilterSelect
        value={selectedContractType}
        onValueChange={onContractTypeChange}
        placeholder={t("contractTypePlaceholder")}
        items={contractTypes}
      />
    </div>
    <div className="w-full">
      <Label className="mb-2 block font-medium text-gray-700 text-sm">
        {t("publicationDateLabel")}
      </Label>
      <FilterSelect
        value={selectedDate}
        onValueChange={onDateChange}
        placeholder={t("publicationDatePlaceholder")}
        items={dateItems}
      />
    </div>
    <div className="w-full">
      <Label className="mb-2 block font-medium text-gray-700 text-sm">{t("distanceLabel")}</Label>
      <div className="flex flex-wrap gap-2">
        {[10, 25, 50, 100, 200].map((dist) => (
          <button
            key={dist}
            type="button"
            onClick={() => onDistanceChange(dist)}
            className={`rounded-lg px-4 py-2 font-semibold text-sm transition-colors ${
              distance === dist
                ? "bg-blue-600 text-white"
                : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {dist >= 200 ? "∞" : `${dist} km`}
          </button>
        ))}
      </div>
    </div>
  </>
);

export function MapFiltersHeader({
  selectedSector,
  onSectorChange,
  selectedContractType,
  onContractTypeChange,
  distance,
  onDistanceChange,
  selectedDate,
  onDateChange,
  onReset,
  isModalOpen: externalModalOpen,
  setIsModalOpen: externalSetModalOpen,
}: MapFiltersHeaderProps) {
  const [internalModalOpen, setInternalModalOpen] = useState(false);
  const isModalOpen = externalModalOpen ?? internalModalOpen;
  const setIsModalOpen = externalSetModalOpen ?? setInternalModalOpen;
  const tCategory = useTranslations("CriteriaCategory");
  const tContract = useTranslations("CriteriaContractType");
  const tDate = useTranslations("DateOption");
  const t = useTranslations("MapFilters");

  const sectors = tCategory.raw("sectors") as Array<{ id: string; title: string }>;
  const contractTypes = tContract.raw("contractTypes") as Array<{
    id: string;
    title: string;
  }>;
  const dateItems = tDate.raw("dates") as Array<{ id: string; title: string }>;

  return (
    <>
      <div className="hidden w-full border-gray-200 border-b bg-white shadow-sm md:block">
        <div className="mx-auto max-w-7xl px-2 sm:px-4">
          <div className="flex h-16 items-center gap-2 overflow-x-auto sm:gap-3 lg:gap-4">
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <FilterIconSVG />
              <span className="whitespace-nowrap font-semibold text-gray-900 text-xs sm:text-sm">
                {t("title")}
              </span>
            </div>
            <FilterSelect
              value={selectedSector}
              onValueChange={onSectorChange}
              placeholder={t("sectorPlaceholder")}
              items={sectors}
              className="w-36 shrink-0 md:w-44 lg:w-52"
            />
            <FilterSelect
              value={selectedContractType}
              onValueChange={onContractTypeChange}
              placeholder={t("contractTypePlaceholder")}
              items={contractTypes}
              className="w-36 shrink-0 md:w-44 lg:w-52"
            />
            <FilterSelect
              value={selectedDate}
              onValueChange={onDateChange}
              placeholder={t("publicationDatePlaceholder")}
              items={dateItems}
              className="w-32 shrink-0 md:w-36 lg:w-44"
            />
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <Slider
                value={[distance]}
                onValueChange={(values) => onDistanceChange(values[0])}
                min={5}
                max={200}
                step={5}
                className={distance >= 200 ? "w-24 opacity-40 sm:w-32" : "w-24 sm:w-32"}
              />
              <span
                className={`min-w-[50px] whitespace-nowrap font-semibold sm:min-w-[60px] ${
                  distance >= 200
                    ? "text-gray-400 text-xl sm:text-2xl"
                    : "text-blue-600 text-xs sm:text-sm"
                }`}
              >
                {distance >= 200 ? "∞" : `${distance} km`}
              </span>
            </div>
            <Button variant="ghost" onClick={onReset} className="ml-auto shrink-0">
              <span className="whitespace-nowrap text-xs sm:text-sm">{t("clearAllButton")}</span>
            </Button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setIsModalOpen(false)} />
          <div className="relative z-[10001] w-full max-w-[500px] rounded-lg border bg-white p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-semibold text-lg">
                <Filter className="h-5 w-5" />
                {t("searchTitle")}
              </h2>
              <Button onClick={() => setIsModalOpen(false)} variant="ghost" size="icon">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4 py-4">
              <FiltersContent
                t={t}
                selectedSector={selectedSector}
                onSectorChange={onSectorChange}
                selectedContractType={selectedContractType}
                onContractTypeChange={onContractTypeChange}
                selectedDate={selectedDate}
                onDateChange={onDateChange}
                distance={distance}
                onDistanceChange={onDistanceChange}
                sectors={sectors}
                contractTypes={contractTypes}
                dateItems={dateItems}
              />
            </div>
            <div className="flex justify-between gap-2">
              <Button variant="outline" onClick={onReset} className="flex-1">
                {t("clearAllButton")}
              </Button>
              <Button onClick={() => setIsModalOpen(false)} className="flex-1">
                {t("applyButton")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
