import { IsString, IsUUID } from "class-validator";

export class CreateConversationDto {
  @IsUUID()
  offerId: string; // l'offre pour laquelle on veut créer la conversation

  @IsString()
  firstMessage: string; // le premier message de la conversation
}
