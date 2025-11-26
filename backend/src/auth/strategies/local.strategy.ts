// strategies/local.strategy.ts

import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { AuthService } from "../auth.service";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      // Nom des champs attendus dans le body de la requête
      usernameField: "email", // ou 'email' selon votre DTO
      passwordField: "password",

      // Optionnel : passer la requête complète à validate()
      passReqToCallback: false,
    });
  }

  /**
   * Méthode appelée automatiquement par Passport
   * Les paramètres email/password sont extraits du body automatiquement
   */
  async validate(email: string, password: string): Promise<any> {
    console.log(`🔍 Tentative de connexion pour: ${email}`);

    // Utiliser votre service d'authentification existant
    const user = await this.authService.validateUser(email, password);

    if (!user) {
      console.log(`❌ Échec de connexion pour: ${email}`);
      throw new UnauthorizedException("Invalid credentials");
    }

    console.log(`✅ Connexion réussie pour: ${email}`);

    // L'utilisateur retourné sera disponible dans req.user
    return user;
  }
}
