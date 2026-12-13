export type AiTier = "fast" | "reasoning";

export type GenerateInput = {
  system: string;
  prompt: string;
  tier: AiTier;
  search: boolean;
};

export type AiProviderName = "gemini" | "anthropic" | "none";

export function activeProvider(): AiProviderName {
  const requested = (process.env.AI_PROVIDER || "gemini").toLowerCase();
  if (requested === "anthropic" && process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (requested === "gemini" && process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return "none";
}

/**
 * Optional model call. Deterministic code paths must not depend on this.
 * Returns null when no key is configured.
 */
export async function generateText(input: GenerateInput): Promise<string | null> {
  const provider = activeProvider();
  if (provider === "none") return null;
  if (provider === "gemini") return gemini(input);
  return anthropic(input);
}

async function gemini(input: GenerateInput): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const { GoogleGenAI } = await import("@google/genai");
  const ai = new GoogleGenAI({ apiKey });
  const model =
    input.tier === "fast"
      ? process.env.GEMINI_FAST_MODEL || "gemini-2.5-flash"
      : process.env.GEMINI_REASONING_MODEL || "gemini-2.5-flash";
  const response = await ai.models.generateContent({
    model,
    contents: input.prompt,
    config: {
      systemInstruction: input.system,
      tools: input.search ? [{ googleSearch: {} }] : undefined,
    },
  });
  return response.text?.trim() || null;
}

async function anthropic(input: GenerateInput): Promise<string | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;
  const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5";
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 1800,
      system: input.system,
      messages: [{ role: "user", content: input.prompt }],
    }),
  });
  if (!response.ok) {
    throw new Error(`Anthropic request failed (${response.status}).`);
  }
  const body = (await response.json()) as { content?: { type: string; text?: string }[] };
  return body.content?.map((block) => block.text || "").join("\n").trim() || null;
}
