import { apiFetch } from "./http";

export interface WaitingListEntry {
  email: string;
  role: "employee" | "pro" | "admin";
  source?: string;
}

export interface WaitingListResponse {
  id: number;
  email: string;
  role: "employee" | "pro" | "admin";
  source?: string;
  createdAt: string;
  updatedAt: string;
}

export const marketingApi = {
  async addToWaitingList(requestData: WaitingListEntry): Promise<WaitingListResponse> {
    const { data } = await apiFetch<WaitingListResponse>("/marketing/waitinglist", {
      method: "POST",
      body: JSON.stringify(requestData),
    });

    return data;
  },
};
