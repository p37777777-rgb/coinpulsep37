import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format a number as a localized currency string.
 * @param value - The numeric value to format
 * @param options.currency - Currency code, defaults to 'USD'
 * @param options.locale - Locale string, defaults to 'en-US'
 * @param options.minDigits - Minimum fraction digits, defaults to 2
 * @param options.maxDigits - Maximum fraction digits, defaults to 2
 * @returns Formatted currency string, e.g. "$87,234.57"
 */
export function formatCurrency(
  value: number,
  options?: {
    currency?: string;
    locale?: string;
    minDigits?: number;
    maxDigits?: number;
  }
): string {
  const {
    currency = 'USD',
    locale = 'en-US',
    minDigits = 2,
    maxDigits = 2,
  } = options ?? {};

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
  }).format(value);
}