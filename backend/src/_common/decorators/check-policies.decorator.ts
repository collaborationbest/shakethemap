import { SetMetadata } from "@nestjs/common";
import type { AppAbility } from "../casl/ability.factory";

// Interface pour les policy handlers complexes
export interface PolicyHandler {
  handle(ability: AppAbility): boolean;
}

// Type pour les policy handlers (function ou classe)
export type PolicyHandlerCallback = (ability: AppAbility) => boolean;

export const CHECK_POLICIES_KEY = "check_policy";

/**
 * Decorator pour vérifier les permissions CASL
 *
 * @example
 * // Simple check
 * @CheckPolicies((ability) => ability.can(Action.Create, Offer))
 *
 * @example
 * // Multiple checks (toutes doivent passer)
 * @CheckPolicies(
 *   (ability) => ability.can(Action.Read, Offer),
 *   (ability) => ability.can(Action.Update, Offer)
 * )
 */
export const CheckPolicies = (...handlers: (PolicyHandler | PolicyHandlerCallback)[]) =>
  SetMetadata(CHECK_POLICIES_KEY, handlers);
