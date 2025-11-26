import { getAutocompleteAddress } from "../api/get-autocomplete-address";

export const addressService = {
  async getAutocompleteAddresses(query: string): Promise<string | null> {
    const data = await getAutocompleteAddress(query);
    return data;
  },
};
