import { Injectable } from "@nestjs/common";

@Injectable()
export class WhatsappChannel {
  send(to: string, content: { message: string }) {
    console.log(`WhatsApp envoyé à ${to}: ${content.message}`);
    // Ici tu mets ton vrai service WhatsApp
  }
}
