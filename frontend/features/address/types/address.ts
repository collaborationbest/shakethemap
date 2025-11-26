export interface Address {
  id: string;
  lat?: number;
  long?: number;
  postcode?: string;
  country?: string;
  line1?: string;
  line2?: string;
  street_number?: string;
  placeId?: string;
  formattedAddress?: string;
}
