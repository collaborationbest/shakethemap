import { apiFetch } from "./http";

export enum ApplicationStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}

export interface CreateApplicationDto {
  offerId: string;
  firstMessage?: string;
}

// Récupérer une application spécifique
// Note: Several more specific retrieval/update helpers were removed as they're
// currently unused in the frontend. Use `getMyApplications`, `createApplication`,
// `deleteApplication` or re-add helpers when a consumer requires them.

// Mettre à jour le statut d'une candidature (recruteurs uniquement)
// updateApplicationStatus removed (unused). Re-add if needed.

// Supprimer une candidature
export async function deleteApplication(id: string): Promise<void> {
  await apiFetch<void>(`/applications/${id}`, {
    method: "DELETE",
  });
}

// Utilitaires
