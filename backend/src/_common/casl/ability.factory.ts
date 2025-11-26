import {
  AbilityBuilder,
  type AbilityClass,
  createMongoAbility,
  type ExtractSubjectType,
  type InferSubjects,
  type MongoAbility,
} from "@casl/ability";
import { Injectable } from "@nestjs/common";
import type { User } from "@users/entities/user.entity";
import type { JwtPayloadDto } from "auth/dtos/jwt-payload.dto";
import { Candidate } from "candidates/candidate.entity";
import { Offer } from "offers/offer.entity";
import { Recruiter } from "recruiters/recruiter.entity";

// Actions disponibles dans l'application
export enum Action {
  Manage = "manage", // Toutes les actions
  Create = "create",
  Read = "read",
  Update = "update",
  Delete = "delete",
}

// Tous les sujets (entités) de l'application
export type Subjects =
  | InferSubjects<typeof Offer | typeof Candidate | typeof Recruiter | typeof User>
  | "all";

// Type de l'ability
export type AppAbility = MongoAbility<[Action, Subjects]>;

@Injectable()
export class AbilityFactory {
  createForUser(user: JwtPayloadDto) {
    const { can, cannot, build } = new AbilityBuilder<AppAbility>(
      createMongoAbility as unknown as AbilityClass<AppAbility>,
    );

    console.log("🔍 [AbilityFactory] createForUser user:", user);

    // ===================================
    // Permissions pour les RECRUTEURS (pro)
    // ===================================
    if (user.role === "pro") {
      // --- Offres ---
      can(Action.Create, Offer);
      can(Action.Read, Offer); // Peut lire toutes les offres

      // Peut éditer/supprimer UNIQUEMENT ses propres offres
      // Note: Cette condition nécessite que l'offre soit chargée avec la relation recruiter.user
      // Pour une meilleure performance, considérez l'ajout d'un champ recruiterId sur Offer
      can(Action.Update, Offer, { "recruiter.user.id": user.id } as any);
      can(Action.Delete, Offer, { "recruiter.user.id": user.id } as any);

      // --- Profil recruteur ---
      // Note: userId est une colonne physique grâce à @JoinColumn({ name: "userId" })
      // Le 'as any' est nécessaire car TypeScript ne reconnaît pas userId comme une propriété explicite
      can(Action.Manage, Recruiter, { userId: user.id } as any); // Peut gérer son propre profil

      // --- Candidats ---
      can(Action.Read, Candidate); // Peut voir les profils publics des candidats

      // Ne peut PAS gérer les profils candidats
      cannot(Action.Update, Candidate);
      cannot(Action.Delete, Candidate);
      cannot(Action.Create, Candidate);
    }

    // ===================================
    // Permissions pour les EMPLOYÉS (employee)
    // ===================================
    if (user.role === "employee") {
      // --- Candidat ---
      // Note: userId est une colonne physique grâce à @JoinColumn({ name: "userId" })
      // Le 'as any' est nécessaire car TypeScript ne reconnaît pas userId comme une propriété explicite
      can(Action.Manage, Candidate, { userId: user.id } as any); // Peut gérer son propre profil candidat

      // --- Offres ---
      can(Action.Read, Offer); // Peut voir toutes les offres

      // Ne peut PAS créer/modifier/supprimer d'offres
      cannot(Action.Create, Offer);
      cannot(Action.Update, Offer);
      cannot(Action.Delete, Offer);

      // --- Recruteurs ---
      can(Action.Read, Recruiter); // Peut voir les profils publics des recruteurs

      // Ne peut PAS gérer les profils recruteurs
      cannot(Action.Update, Recruiter);
      cannot(Action.Delete, Recruiter);
      cannot(Action.Create, Recruiter);
    }

    return build({
      // Options avancées
      detectSubjectType: (item) => item.constructor as ExtractSubjectType<Subjects>,
    });
  }
}
