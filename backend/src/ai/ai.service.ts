import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import OpenAI from "openai";

@Injectable()
export class AIService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>("OPENAI_API");
    if (!apiKey) {
      throw new Error("OPENAI_API key is not configured");
    }
    this.openai = new OpenAI({ apiKey });
  }

  async getSuggestion(query: string, context: string | undefined): Promise<string> {
    let contentSystem =
      "Tu es un assistant qui améliore les textes en français. Réponds uniquement avec le texte amélioré, sans explications supplémentaires.";
    const contentUser = `Ameliore ce message : ${query}`;
    if (context) {
      contentSystem = `context: ${context}, message: ${query}`;
    }
    console.log("contentUser", contentUser);
    console.log("contentSystem", contentSystem);

    try {
      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: contentSystem,
          },
          {
            role: "user",
            content: contentUser,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      const suggestion = completion.choices[0]?.message?.content || query;
      return suggestion.trim();
    } catch (error) {
      console.error("OpenAI API error:", error);
      throw new Error("Failed to get AI suggestion");
    }
  }
}
