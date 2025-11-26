import { Global, Module } from "@nestjs/common";
import { AbilityFactory } from "./ability.factory";

/**
 * Module CASL global pour les permissions
 * @Global pour être disponible dans toute l'application
 */
@Global()
@Module({
  providers: [AbilityFactory],
  exports: [AbilityFactory],
})
export class CaslModule {}
