import type { Address } from "../types/address";

export function formatAddress(address: Address | undefined): string | null {
  if (!address) return null;
  const parts = [];
  if (address.line1) parts.push(address.line1);
  if (address.postcode) parts.push(address.postcode);
  if (address.country) parts.push(address.country);
  return parts.join(", ") || "";
}
