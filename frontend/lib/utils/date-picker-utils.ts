/**
 * Utility functions for CustomDatePicker component
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

export interface DateValue {
  day: number;
  month: number;
  year: number;
}

export type ScrollType = "day" | "month" | "year";

// ============================================================================
// Constants
// ============================================================================

export const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const ITEM_HEIGHT = 40;
export const PADDING_HEIGHT = 20;
export const SCROLL_DEBOUNCE_MS = 300;
export const YEAR_RANGE = 100;

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Get array of days in a specific month and year
 */
export const getDaysInMonth = (month: number, year: number): number[] => {
  const daysCount = new Date(year, month, 0).getDate();
  return Array.from({ length: daysCount }, (_, i) => i + 1);
};

/**
 * Get array of months (1-12)
 */
export const getMonths = (): number[] => Array.from({ length: 12 }, (_, i) => i + 1);

/**
 * Get array of years within the specified range
 */
export const getYears = (): number[] => {
  const currentYear = new Date().getFullYear();
  const startYear = currentYear - YEAR_RANGE;
  return Array.from({ length: YEAR_RANGE + 1 }, (_, i) => startYear + i);
};

/**
 * Parse date string to DateValue object
 */
export const parseDateValue = (value: string): DateValue | null => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return {
    day: date.getDate(),
    month: date.getMonth() + 1,
    year: date.getFullYear(),
  };
};

/**
 * Format DateValue to ISO date string (YYYY-MM-DD)
 */
export const formatDateString = (date: DateValue): string => {
  const { year, month, day } = date;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

/**
 * Format DateValue to display string (DD/MM/YYYY)
 */
export const formatDisplayDate = (date: DateValue): string => {
  const { day, month, year } = date;
  return `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`;
};

/**
 * Validate if a date is within min/max constraints
 */
export const isDateInRange = (date: DateValue, minDate?: Date, maxDate?: Date): boolean => {
  const dateObj = new Date(date.year, date.month - 1, date.day);

  if (minDate && dateObj < minDate) return false;
  if (maxDate && dateObj > maxDate) return false;

  return true;
};

/**
 * Get the number of days in a month, accounting for leap years
 */
export const getDaysInMonthCount = (month: number, year: number): number => {
  return new Date(year, month, 0).getDate();
};

/**
 * Check if a year is a leap year
 */
export const isLeapYear = (year: number): boolean => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};

/**
 * Get the current date as DateValue
 */
export const getCurrentDate = (): DateValue => {
  const now = new Date();
  return {
    day: now.getDate(),
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  };
};

/**
 * Create a DateValue from individual components
 */
export const createDateValue = (day: number, month: number, year: number): DateValue => ({
  day,
  month,
  year,
});

/**
 * Compare two DateValue objects
 */
export const compareDateValues = (date1: DateValue, date2: DateValue): number => {
  const d1 = new Date(date1.year, date1.month - 1, date1.day);
  const d2 = new Date(date2.year, date2.month - 1, date2.day);

  if (d1 < d2) return -1;
  if (d1 > d2) return 1;
  return 0;
};
