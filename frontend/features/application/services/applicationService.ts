import { cancelApplication } from "../api/cancel-application";
import { createApplication } from "../api/create-application";
import { getMyApplications } from "../api/get-my-applications";
import type { Application } from "../types/application";
import type { CreateApplication } from "../types/create-application";

export const applicationService = {
  async getMyApplications(): Promise<Application[]> {
    const data = await getMyApplications();
    return data;
  },
  async createApplication(applicationData: CreateApplication): Promise<Application> {
    const data = await createApplication(applicationData);
    return data;
  },
  async cancel(applicationId: string, offerId: string, message: string): Promise<Application> {
    const data = await cancelApplication(applicationId, offerId, message);
    return data;
  },
};
