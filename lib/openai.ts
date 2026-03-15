import OpenAI from "openai";

let cachedClient: OpenAI | null = null;
let cachedClientSignature: string | null = null;

export type GenerationProvider = "groq" | "openai";

interface ProviderConfig {
  provider: GenerationProvider;
  apiKey: string;
  baseURL?: string;
  model: string;
}

function getPreferredProvider(): GenerationProvider {
  const explicitProvider = process.env.AI_PROVIDER?.trim().toLowerCase();

  if (explicitProvider === "groq" || explicitProvider === "openai") {
    return explicitProvider;
  }

  if (process.env.GROQ_API_KEY) {
    return "groq";
  }

  return "openai";
}

export function getGenerationProviderConfig(): ProviderConfig {
  const provider = getPreferredProvider();

  if (provider === "groq") {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      throw new Error(
        "Missing GROQ_API_KEY environment variable. Add a Groq API key or switch AI_PROVIDER back to openai.",
      );
    }

    return {
      provider,
      apiKey,
      baseURL: "https://api.groq.com/openai/v1",
      model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
    };
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "Missing OPENAI_API_KEY environment variable. Add an OpenAI key or set AI_PROVIDER=groq with a valid GROQ_API_KEY.",
    );
  }

  return {
    provider,
    apiKey,
    model: process.env.OPENAI_MODEL || "gpt-5-mini",
  };
}

export function getOpenAIClient() {
  const providerConfig = getGenerationProviderConfig();
  const clientSignature = [
    providerConfig.provider,
    providerConfig.baseURL || "",
    providerConfig.model,
    providerConfig.apiKey,
  ].join(":");

  if (!cachedClient || cachedClientSignature !== clientSignature) {
    cachedClient = new OpenAI({
      apiKey: providerConfig.apiKey,
      baseURL: providerConfig.baseURL,
    });
    cachedClientSignature = clientSignature;
  }

  return cachedClient;
}
