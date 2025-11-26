// Structure de base pour toutes les réponses
export interface BaseResponseDto<T = any> {
  data?: T;
  meta?: {
    correlationId?: string;
    version?: string;
  };
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}
