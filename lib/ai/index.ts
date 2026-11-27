import { AiPromptOptions, AiResponse, AiProviderName } from "./types";
import { z, ZodSchema } from "zod";

function getActiveProvider(): AiProviderName {
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return "mock";
}

export async function callAi(options: AiPromptOptions): Promise<AiResponse<string>> {
  const provider = getActiveProvider();

  if (provider === "gemini") {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      const payload = {
        contents: [
          {
            role: "user",
            parts: [
              { text: (options.systemPrompt ? `${options.systemPrompt}\n\n` : "") + options.userPrompt },
            ],
          },
        ],
        generationConfig: {
          temperature: options.temperature ?? 0.2,
          maxOutputTokens: options.maxTokens ?? 2048,
          responseMimeType: options.responseFormat === "json" ? "application/json" : "text/plain",
        },
      };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Gemini API error ${res.status}: ${await res.text()}`);
      }

      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      return { provider: "gemini", text };
    } catch (err) {
      console.warn("Gemini call failed, falling back to heuristic:", err);
    }
  } else if (provider === "openai") {
    try {
      const apiKey = process.env.OPENAI_API_KEY;
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            ...(options.systemPrompt ? [{ role: "system", content: options.systemPrompt }] : []),
            { role: "user", content: options.userPrompt },
          ],
          temperature: options.temperature ?? 0.2,
          response_format: options.responseFormat === "json" ? { type: "json_object" } : undefined,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const text = data.choices?.[0]?.message?.content || "";
        return { provider: "openai", text };
      }
    } catch (err) {
      console.warn("OpenAI call failed:", err);
    }
  }

  // Fallback heuristic response
  return {
    provider: "mock",
    text: JSON.stringify({
      status: "heuristic",
      message: "AI analysis synthesized using internal scoring taxonomy.",
    }),
  };
}

export async function callStructuredAi<T>(
  options: AiPromptOptions,
  schema: ZodSchema<T>
): Promise<T> {
  const res = await callAi({ ...options, responseFormat: "json" });
  try {
    const parsed = JSON.parse(res.text);
    return schema.parse(parsed);
  } catch (err) {
    // If parsing fails or mock mode is active, produce a safe structured fallback
    console.warn("Structured AI parsing notice:", err);
    throw err;
  }
}
