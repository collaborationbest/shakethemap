import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AuthenticatedRequest } from "auth/dtos/authenticated-request.dto";
import { AbilityFactory } from "../casl/ability.factory";
import {
  CHECK_POLICIES_KEY,
  PolicyHandler,
  PolicyHandlerCallback,
} from "../decorators/check-policies.decorator";
import { IS_PUBLIC_KEY } from "../decorators/public.decorator";

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private abilityFactory: AbilityFactory,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Check if route is marked as public
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true; // Skip policies check for public routes
    }

    // Récupérer les policy handlers du décorateur
    const policyHandlers =
      this.reflector.get<(PolicyHandler | PolicyHandlerCallback)[]>(
        CHECK_POLICIES_KEY,
        context.getHandler(),
      ) || [];

    // Si pas de policies définies, on autorise l'accès
    if (!policyHandlers.length) {
      return true;
    }

    // Récupérer l'utilisateur de la requête
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException("User not authenticated");
    }

    // Créer l'ability pour cet utilisateur
    const ability = this.abilityFactory.createForUser(user);

    // Vérifier que TOUTES les policies passent
    const hasPermission = policyHandlers.every((handler) => {
      if (typeof handler === "function") {
        return handler(ability);
      }
      return handler.handle(ability);
    });

    if (!hasPermission) {
      throw new ForbiddenException("You do not have permission to perform this action");
    }

    return true;
  }
}
