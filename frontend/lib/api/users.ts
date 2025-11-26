import { apiFetch } from "./http";

export interface Email {
  email: string;
  verified?: boolean;
}

export interface UpdateEmailDto {
  email: string;
}

export interface UpdatePasswordDto {
  currentPassword?: string;
  password: string;
}

// Récupérer l'email de l'utilisateur
export async function getEmail(): Promise<Email> {
  const { data } = await apiFetch<Email>("/users/email");

  return data;
}

// Demander le changement d'email avec vérification
export async function requestEmailChange(requestData: UpdateEmailDto): Promise<void> {
  const { meta } = await apiFetch<void>("/users/email/verification", {
    method: "POST",
    body: JSON.stringify(requestData),
  });

  if (meta?.correlationId) {
    // Log or track correlationId for requestEmailChange
  }
}

// Vérifier l'email par token
export async function verifyEmail(token: string): Promise<void> {
  await apiFetch<void>(`/users/email/verify?token=${encodeURIComponent(token)}`);
}

// Confirmer la vérification d'email par code ou token
export async function confirmEmailVerification(data: {
  token?: string;
  code?: string;
}): Promise<void> {
  await apiFetch<void>("/users/email/confirm", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Obtenir le statut de vérification d'email
export async function getEmailVerificationStatus(): Promise<{ verified: boolean; email: string }> {
  const { data } = await apiFetch<{ verified: boolean; email: string }>("/users/email/status");

  return data;
}
