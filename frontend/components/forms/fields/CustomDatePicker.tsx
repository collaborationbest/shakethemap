"use client";

import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  type DateValue,
  formatDateString,
  formatDisplayDate,
  getDaysInMonth,
  getMonths,
  getYears,
  ITEM_HEIGHT,
  MONTH_NAMES,
  parseDateValue,
  SCROLL_DEBOUNCE_MS,
  type ScrollType,
} from "@/lib/utils/date-picker-utils";

// ============================================================================
// Types & Interfaces
// ============================================================================

interface CustomDatePickerProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  error?: string;
  validationSchema?: z.ZodSchema<any>;
  required?: boolean;
}

// ============================================================================
// Types & Interfaces (imported from utils)
// ============================================================================

// ============================================================================
// Sub-Components
// ============================================================================

interface ScrollColumnProps {
  items: (number | string)[];
  selectedValue: number;
  onSelect: (value: number) => void;
  onScroll: () => void;
  scrollRef: React.RefObject<HTMLDivElement>;
  formatter?: (value: number) => string;
}

const ScrollColumn = ({
  items,
  selectedValue,
  onSelect,
  onScroll,
  scrollRef,
  formatter = (v) => String(v),
}: ScrollColumnProps) => (
  <div className="relative flex-1">
    <div ref={scrollRef} className="scrollbar-hide h-full overflow-y-auto" onScroll={onScroll}>
      <div className="h-20" />
      {items.map((item) => {
        const value = typeof item === "number" ? item : parseInt(String(item), 10);
        return (
          <button
            type="button"
            key={item}
            className={cn(
              "flex h-10 w-full cursor-pointer items-center justify-center border-0 bg-transparent text-sm transition-colors",
              selectedValue === value ? "font-medium text-gray-900" : "text-gray-400",
            )}
            onClick={() => onSelect(value)}
            tabIndex={0}
            aria-pressed={selectedValue === value}
          >
            {formatter(value)}
          </button>
        );
      })}
      <div className="h-20" />
    </div>

    {/* Gradient indicators */}
    <div className="pointer-events-none absolute top-0 right-0 left-0 h-6 bg-gradient-to-b from-white to-transparent" />
    <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-6 bg-gradient-to-t from-white to-transparent" />
  </div>
);

// ============================================================================
// Main Component
// ============================================================================

export const CustomDatePicker = ({
  name,
  label,
  value,
  onChange,
  placeholder = "Select date",
  className,
  disabled = false,
  error,
  validationSchema,
  required = false,
}: CustomDatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<DateValue>(() => ({
    day: 1,
    month: 1,
    year: new Date().getFullYear(),
  }));
  const [validationError, setValidationError] = useState<string>("");

  const dayRef = useRef<HTMLDivElement>(null);
  const monthRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Memoized values
  const days = useMemo(
    () => getDaysInMonth(selectedDate.month, selectedDate.year),
    [selectedDate.month, selectedDate.year],
  );
  const months = useMemo(() => getMonths(), []);
  const years = useMemo(() => getYears(), []);

  // ============================================================================
  // Effects
  // ============================================================================

  // Sync external value to internal state
  useEffect(() => {
    if (value) {
      const parsed = parseDateValue(value);
      if (parsed) {
        setSelectedDate(parsed);
      }
    }
  }, [value]);

  // Scroll to selected values when dropdown opens
  useEffect(() => {
    if (!isOpen) return;

    const scrollToSelected = (ref: React.RefObject<HTMLDivElement>, index: number) => {
      if (ref.current) {
        ref.current.scrollTop = (index + 1) * ITEM_HEIGHT;
      }
    };

    scrollToSelected(dayRef, days.indexOf(selectedDate.day));
    scrollToSelected(monthRef, selectedDate.month - 1);
    scrollToSelected(yearRef, years.indexOf(selectedDate.year));
  }, [isOpen, selectedDate, days, years]);

  // Handle date change with validation
  useEffect(() => {
    if (!isOpen) return;

    const timeoutId = setTimeout(() => {
      const dateString = formatDateString(selectedDate);

      if (validationSchema) {
        try {
          // Parse the dateString directly, not wrapped in an object
          validationSchema.parse(dateString);
          setValidationError("");
          onChange(dateString);
        } catch (err) {
          if (err instanceof z.ZodError) {
            setValidationError(err.errors[0].message);
          }
        }
      } else {
        onChange(dateString);
      }
    }, SCROLL_DEBOUNCE_MS);

    return () => clearTimeout(timeoutId);
  }, [selectedDate, isOpen, onChange, validationSchema]);

  // Close dropdown on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // ============================================================================
  // Handlers
  // ============================================================================

  const handleScroll = useCallback(
    (type: ScrollType) => {
      const refMap = { day: dayRef, month: monthRef, year: yearRef };
      const ref = refMap[type];

      if (!ref.current) return;

      const scrollTop = ref.current.scrollTop;
      const index = Math.round((scrollTop - ITEM_HEIGHT) / ITEM_HEIGHT);

      switch (type) {
        case "day": {
          const newDay = days[Math.max(0, index)] || days[0];
          setSelectedDate((prev) => ({ ...prev, day: newDay }));
          break;
        }
        case "month": {
          const newMonth = Math.max(1, Math.min(12, index + 1));
          setSelectedDate((prev) => ({ ...prev, month: newMonth }));
          break;
        }
        case "year": {
          const newYear = years[Math.max(0, Math.min(years.length - 1, index))] || years[0];
          setSelectedDate((prev) => ({ ...prev, year: newYear }));
          break;
        }
      }
    },
    [days, years],
  );

  const toggleDropdown = useCallback(() => {
    if (!disabled) {
      setIsOpen((prev) => !prev);
    }
  }, [disabled]);

  // ============================================================================
  // Render
  // ============================================================================

  const displayValue =
    value && parseDateValue(value) ? formatDisplayDate(selectedDate) : placeholder;

  return (
    <div className={cn("space-y-2", className)}>
      {/* Label */}
      <Label htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </Label>

      {/* Trigger Button */}
      <div
        id={name}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2",
          "bg-white text-gray-900 placeholder-gray-500 shadow-sm",
          "border border-gray-300 hover:border-gray-400",
          "transition-all duration-200 hover:shadow-md",
          error && "border-red-300 bg-red-50 shadow-red-100",
          disabled && "cursor-not-allowed bg-gray-100 opacity-50",
        )}
        style={{
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)",
          borderRadius: "16px",
        }}
        onClick={toggleDropdown}
      >
        <span className={cn(value ? "text-gray-900" : "text-gray-500")}>{displayValue}</span>
        <svg
          className={cn("h-4 w-4 text-gray-400 transition-transform", isOpen && "rotate-180")}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute top-full right-0 left-0 z-50 mt-1 overflow-hidden rounded-lg bg-white shadow-lg"
        >
          <div className="flex h-48">
            <ScrollColumn
              items={days}
              selectedValue={selectedDate.day}
              onSelect={(day) => setSelectedDate((prev) => ({ ...prev, day }))}
              onScroll={() => handleScroll("day")}
              scrollRef={dayRef}
              formatter={(v) => String(v).padStart(2, "0")}
            />

            <ScrollColumn
              items={months}
              selectedValue={selectedDate.month}
              onSelect={(month) => setSelectedDate((prev) => ({ ...prev, month }))}
              onScroll={() => handleScroll("month")}
              scrollRef={monthRef}
              formatter={(v) => MONTH_NAMES[v - 1]}
            />

            <ScrollColumn
              items={years}
              selectedValue={selectedDate.year}
              onSelect={(year) => setSelectedDate((prev) => ({ ...prev, year }))}
              onScroll={() => handleScroll("year")}
              scrollRef={yearRef}
            />
          </div>
        </div>
      )}

      {/* Error Message */}
      {(error || validationError) && (
        <p className="mt-1 text-red-600 text-sm">{error || validationError}</p>
      )}
    </div>
  );
};
