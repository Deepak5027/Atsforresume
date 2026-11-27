export type AiProviderName = "gemini" | "openai" | "anthropic" | "mock";

export interface AiPromptOptions {
  systemPrompt?: string;
  userPrompt: string;
  temperature?: number;
  maxTokens?: number;
  responseFormat?: "json" | "text";
}

export interface AiResponse<T = unknown> {
  provider: AiProviderName;
  text: string;
  data?: T;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}
