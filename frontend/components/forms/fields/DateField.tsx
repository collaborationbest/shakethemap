// components/forms/fields/DateField.tsx
"use client";

import { useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import type { z } from "zod";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface DateFieldProps {
  name: string;
  label: string | null;
  value: string | Date;
  error: z.ZodError | null;
  required?: boolean;
  onChange: (value: string) => void;
  className?: string;
  min?: string | Date;
  max?: string | Date;
  disabled?: boolean;
  helpText?: string;
}

export const DateField = (props: DateFieldProps) => {
  const {
    name,
    label,
    value,
    error,
    required = false,
    onChange,
    className,
    min,
    max,
    disabled = false,
    helpText,
  } = props;

  // État local pour les valeurs séparées
  const [day, setDay] = useState<number>(1);
  const [month, setMonth] = useState<number>(1);
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const t = useTranslations("DateField");

  // Noms des mois
  const monthNames = Array.from({ length: 12 }, (_, i) => t(`months.${i}`));

  // Convertir une date en objet avec jour/mois/année
  const parseDate = (dateValue: string | Date | undefined) => {
    if (!dateValue) return { day: 1, month: 1, year: new Date().getFullYear() };

    let date: Date;
    if (dateValue instanceof Date) {
      date = dateValue;
    } else {
      // Pour les strings, parser manuellement pour éviter les problèmes de fuseau horaire
      const parts = dateValue.split("-");
      if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const day = parseInt(parts[2], 10);
        date = new Date(year, month - 1, day);
      } else {
        date = new Date(dateValue);
      }
    }

    return {
      day: date.getDate(),
      month: date.getMonth() + 1,
      year: date.getFullYear(),
    };
  };

  // Convertir jour/mois/année en string ISO (éviter les problèmes de fuseau horaire)
  const formatToISO = (d: number, m: number, y: number): string => {
    const date = new Date(y, m - 1, d);
    // Utiliser les méthodes locales pour éviter les problèmes de fuseau horaire
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Initialiser les valeurs
  useEffect(() => {
    const parsed = parseDate(value);
    setDay(parsed.day);
    setMonth(parsed.month);
    setYear(parsed.year);
  }, [value]);

  // Fonction pour émettre le changement de date
  const emitDateChange = React.useCallback(
    (newDay: number, newMonth: number, newYear: number) => {
      const isoString = formatToISO(newDay, newMonth, newYear);
      onChange(isoString);
    },
    [onChange],
  );

  // Générer les options pour les jours (selon le mois et l'année)
  const getDaysInMonth = (m: number, y: number): number => {
    return new Date(y, m, 0).getDate();
  };

  const daysInMonth = getDaysInMonth(month, year);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Générer les années (plage de 100 ans)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => ({
    value: currentYear - 50 + i,
    key: `year-${i}`,
    label: currentYear - 50 + i,
  }));

  // Générer les mois (12 mois)
  const months = Array.from({ length: 12 }, (_, i) => ({
    value: i + 1,
    key: `month-${i}`,
    label: monthNames[i],
  }));

  // Gestion des limites min/max
  const minDate = min ? parseDate(min) : null;
  const maxDate = max ? parseDate(max) : null;

  const isDayDisabled = (d: number) => {
    if (!minDate && !maxDate) return false;
    const testDate = new Date(year, month - 1, d);
    if (minDate) {
      const minTest = new Date(minDate.year, minDate.month - 1, minDate.day);
      if (testDate < minTest) return true;
    }
    if (maxDate) {
      const maxTest = new Date(maxDate.year, maxDate.month - 1, maxDate.day);
      if (testDate > maxTest) return true;
    }
    return false;
  };

  const isMonthDisabled = (m: number) => {
    if (!minDate && !maxDate) return false;
    if (minDate && year === minDate.year && m < minDate.month) return true;
    if (maxDate && year === maxDate.year && m > maxDate.month) return true;
    return false;
  };

  const isYearDisabled = (y: number) => {
    if (!minDate && !maxDate) return false;
    if (minDate && y < minDate.year) return true;
    if (maxDate && y > maxDate.year) return true;
    return false;
  };

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <Label htmlFor={name}>
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </Label>
      )}
      <div className="grid grid-cols-3 gap-2">
        {/* Jour */}
        <div className="space-y-1">
          <div className="font-medium text-gray-600 text-xs dark:text-gray-400">{t("day")}</div>
          <div className="relative">
            <select
              value={day}
              onChange={(e) => {
                const newDay = parseInt(e.target.value, 10);
                setDay(newDay);
                emitDateChange(newDay, month, year);
              }}
              disabled={disabled}
              className={cn(
                "w-full rounded-lg border bg-white px-3 py-2 text-gray-900 text-sm dark:bg-gray-800 dark:text-white",
                "focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500",
                error && "border-red-500 focus:ring-red-500",
                disabled && "cursor-not-allowed bg-gray-100 text-gray-500 dark:bg-gray-700",
              )}
            >
              {days.map((d) => (
                <option key={d} value={d} disabled={isDayDisabled(d)}>
                  {d.toString().padStart(2, "0")}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mois */}
        <div className="space-y-1">
          <div className="font-medium text-gray-600 text-xs dark:text-gray-400">{t("month")}</div>
          <div className="relative">
            <select
              value={month}
              onChange={(e) => {
                const newMonth = parseInt(e.target.value, 10);
                setMonth(newMonth);
                // Ajuster le jour si nécessaire
                const daysInNewMonth = getDaysInMonth(newMonth, year);
                const adjustedDay = day > daysInNewMonth ? daysInNewMonth : day;
                if (day > daysInNewMonth) {
                  setDay(adjustedDay);
                }
                emitDateChange(adjustedDay, newMonth, year);
              }}
              disabled={disabled}
              className={cn(
                "w-full rounded-lg border bg-white px-3 py-2 text-gray-900 text-sm dark:bg-gray-800 dark:text-white",
                "focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500",
                error && "border-red-500 focus:ring-red-500",
                disabled && "cursor-not-allowed bg-gray-100 text-gray-500 dark:bg-gray-700",
              )}
            >
              {months.map((m) => (
                <option key={m.key} value={m.value} disabled={isMonthDisabled(m.value)}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Année */}
        <div className="space-y-1">
          <div className="font-medium text-gray-600 text-xs dark:text-gray-400">{t("year")}</div>
          <div className="relative">
            <select
              value={year}
              onChange={(e) => {
                const newYear = parseInt(e.target.value, 10);
                setYear(newYear);
                // Ajuster le jour si nécessaire
                const daysInNewYear = getDaysInMonth(month, newYear);
                const adjustedDay = day > daysInNewYear ? daysInNewYear : day;
                if (day > daysInNewYear) {
                  setDay(adjustedDay);
                }
                emitDateChange(adjustedDay, month, newYear);
              }}
              disabled={disabled}
              className={cn(
                "w-full rounded-lg border bg-white px-3 py-2 text-gray-900 text-sm dark:bg-gray-800 dark:text-white",
                "focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500",
                error && "border-red-500 focus:ring-red-500",
                disabled && "cursor-not-allowed bg-gray-100 text-gray-500 dark:bg-gray-700",
              )}
            >
              {years.map((y) => (
                <option key={y.key} value={y.value} disabled={isYearDisabled(y.value)}>
                  {y.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {helpText && !error && <p className="text-gray-500 text-sm dark:text-gray-400">{helpText}</p>}
      {error && (
        <p className="text-red-600 text-sm dark:text-red-400">
          {error?.errors[0]?.message || "Date invalide"}
        </p>
      )}
    </div>
  );
};
