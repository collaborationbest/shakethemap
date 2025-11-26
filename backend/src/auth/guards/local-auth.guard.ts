// guards/local-auth.guard.ts
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class LocalAuthGuard extends AuthGuard("local") {
  // Optionnel : personnaliser la gestion des erreurs
  override handleRequest(err: any, user: any, _info: any) {
    // Si une erreur est lancée dans LocalStrategy.validate()
    if (err) {
      throw err;
    }

    // Si validate() retourne null/undefined
    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    // Retourner l'utilisateur (sera attaché à req.user)
    return user;
  }
}
