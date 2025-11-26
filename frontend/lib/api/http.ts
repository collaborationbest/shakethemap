export interface BaseResponseDto<T = any> {
  data?: T;
  meta?: {
    correlationId: string;
    version?: string;
  };
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  statusCode?: number;
}

export class ApiError extends Error {
  status: number;
  code?: string;
  details?: any;
  meta?: BaseResponseDto["meta"];
  statusCode?: number;
  response?: any;

  constructor(params: {
    message: string;
    status: number;
    code?: string;
    details?: any;
    meta?: BaseResponseDto["meta"];
    response?: any;
  }) {
    super(params.message);
    this.name = "ApiError";
    this.status = params.status;
    this.code = params.code;
    this.details = params.details;
    this.meta = params.meta;
    this.response = params.response;
  }
}

type ApiFetchOptions = RequestInit & {
  // pour des endpoints spéciaux (file/stream ou legacy sans enveloppe)
  expectBaseEnvelope?: boolean; // default: true
  signal?: AbortSignal;
};

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<{ data: T; meta?: BaseResponseDto["meta"] }> {
  const { expectBaseEnvelope = true, headers, ...rest } = options;

  // Déterminer les headers appropriés
  const defaultHeaders: Record<string, string> = {};

  // Ne pas forcer Content-Type pour FormData (le navigateur le fait automatiquement)
  if (!(rest.body instanceof FormData)) {
    defaultHeaders["Content-Type"] = "application/json";
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://shakethemap.guillaumeschaffer.fr/api";

  const res = await fetch(`${apiUrl}${path}`, {
    ...rest,
    credentials: "include",
    headers: {
      ...defaultHeaders,
      ...headers,
    },
  });

  // Tentative de lecture du body (peut être vide)
  const text = await res.text();
  const maybeJson = text ? safeJsonParse(text) : null;
  const headerCorrelation = res.headers.get("x-correlation-id") || undefined;

  // Si on attend l'enveloppe standard
  if (expectBaseEnvelope) {
    const body = (maybeJson ?? {}) as BaseResponseDto<T>;

    const meta =
      body.meta ?? (headerCorrelation ? { correlationId: headerCorrelation } : undefined);
    const error = body.error;

    // Cas 1: HTTP non-2xx -> on jette avec infos d'erreur si dispo
    if (!res.ok) {
      throw new ApiError({
        message: maybeJson?.message || error?.message || `API error: ${res.status}`,
        status: res.status,
        code: error?.code,
        details: error?.details,
        meta,
        response: body,
      });
    }

    // Cas 2: HTTP 2xx mais enveloppe signale une erreur (erreur métier)
    if (error) {
      throw new ApiError({
        message: error.message || "Unexpected API business error",
        status: res.status,
        code: error.code,
        details: error.details,
        meta,
        response: body,
      });
    }

    // Cas 3: succès normal
    return { data: body.data as T, meta };
  }

  // Mode "pas d'enveloppe"
  if (!res.ok) {
    throw new ApiError({
      message: `API error: ${res.status}`,
      status: res.status,
      meta: headerCorrelation ? { correlationId: headerCorrelation } : undefined,
      response: maybeJson ?? text,
    });
  }

  // Retour brut si JSON, sinon text
  const data = (maybeJson ?? (text as any)) as T;
  const meta = headerCorrelation ? { correlationId: headerCorrelation } : undefined;
  return { data, meta };
}

function safeJsonParse(input: string) {
  try {
    return JSON.parse(input);
  } catch {
    return null;
  }
}
