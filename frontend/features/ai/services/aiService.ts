import { getAISuggestion } from "../api/get-ai-suggestion";

export const aiService = {
  async getAISuggestions(query: string, context?: string): Promise<string | null> {
    const data = await getAISuggestion(query, context);
    return data;
  },
};
