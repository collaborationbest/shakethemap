import { apiFetch } from "./http";

export interface Alert {
  id: number;
  distance?: number;
  notifyByEmail: boolean;
  notifyBySms: boolean;
  notifyByWhatsapp: boolean;
  jobTitles: string[];
  searchAddress?: string;
  contractTypes: ContractType[];
}

export interface ContractType {
  id: number;
  name: string;
}

export interface CreateAlertDto {
  distance?: number;
  notifyByEmail?: boolean;
  notifyBySms?: boolean;
  notifyByWhatsapp?: boolean;
  contractTypeIds?: number[];
  jobTitles?: string[];
  searchAddress?: string;
}

export interface UpdateAlertDto extends Partial<CreateAlertDto> {}

export async function getAlert(): Promise<Alert | null> {
  const { data } = await apiFetch<Alert | null>("/alerts");

  return data;
}

export async function saveAlert(requestData: CreateAlertDto): Promise<Alert> {
  const { data } = await apiFetch<Alert>("/alerts", {
    method: "POST",
    body: JSON.stringify(requestData),
  });

  return data;
}
