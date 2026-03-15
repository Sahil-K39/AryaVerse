import { NextResponse } from "next/server";
import { zodTextFormat } from "openai/helpers/zod";
import { ZodError } from "zod";

import { getRequestUser } from "@/lib/auth";
import { generateDemoCampaign } from "@/lib/demo-generator";
import {
  getGenerationProviderConfig,
  getOpenAIClient,
} from "@/lib/openai";
import {
  generateCampaignInputSchema,
  generatedCampaignSchema,
  type BudgetAllocation,
  type GenerateCampaignInput,
  type GenerateCampaignResponse,
  type GeneratedCampaign,
} from "@/types/campaign";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `
You are AdSpark, an expert digital marketing strategist for small businesses in India.
Create a concise, high-quality campaign package that is practical and launch-ready.
Return only data that matches the requested JSON schema.
Requirements:
- Keep campaignTitle punchy and launch-ready.
- Keep headline sharp and ad-friendly.
- Write adCopy in plain text using 2 to 4 persuasive sentences.
- Write caption as an Instagram-ready caption in plain text.
- Provide 5 to 8 relevant hashtags.
- Recommend 2 to 4 platforms that fit the business, audience, and goal in India.
- Budget split percentages must total 100.
- Budget split amounts must align with the provided budget in INR.
- Favor realistic India-ready channels like Instagram, Facebook, WhatsApp, YouTube, Google Search, and LinkedIn when relevant.
- Keep the tone natural for Indian small-business marketing without using forced slang.
- Content plan must contain exactly 7 entries labeled Day 1 through Day 7.
- Do not mention AI, JSON, or schema rules in the output.
`.trim();

function buildUserPrompt(input: GenerateCampaignInput) {
  return `
Create a digital marketing campaign for this small business in India:

Business name: ${input.businessName}
Business type: ${input.businessType}
Target audience: ${input.targetAudience}
Location: ${input.location}
Budget (INR): ${input.budget}
Goal: ${input.goal}

Make the strategy realistic for a small business owner in India and polished enough for a production SaaS workflow.
`.trim();
}

function normalizeHashtags(hashtags: string[]) {
  return hashtags
    .map((value) => value.trim().replace(/\s+/g, ""))
    .map((value) => (value.startsWith("#") ? value : `#${value.replace(/^#+/, "")}`))
    .filter((value, index, array) => value.length > 1 && array.indexOf(value) === index);
}

function normalizeBudgetSplit(
  budgetSplit: BudgetAllocation[],
  recommendedPlatforms: string[],
  budget: number,
) {
  const source = budgetSplit.length
    ? budgetSplit
    : recommendedPlatforms.map((platform) => ({
        platform,
        percentage: 100 / Math.max(recommendedPlatforms.length, 1),
        amount: 0,
      }));

  const uniqueSplit = source.filter((item, index, array) => {
    const platform = item.platform.trim();

    return (
      platform.length > 0 &&
      array.findIndex((entry) => entry.platform.trim() === platform) === index
    );
  });

  const total = uniqueSplit.reduce(
    (sum, item) => sum + Math.max(0, Number(item.percentage) || 0),
    0,
  );

  const normalizedPercentages =
    total > 0
      ? uniqueSplit.map((item) => ((Number(item.percentage) || 0) / total) * 100)
      : uniqueSplit.map(() => 100 / Math.max(uniqueSplit.length, 1));

  let percentageAllocated = 0;
  let amountAllocated = 0;

  return uniqueSplit.map((item, index) => {
    const isLast = index === uniqueSplit.length - 1;
    const percentage = isLast
      ? Math.max(0, 100 - percentageAllocated)
      : Math.max(0, Math.round(normalizedPercentages[index] || 0));

    percentageAllocated += percentage;

    const amount = isLast
      ? Math.max(0, budget - amountAllocated)
      : Math.max(0, Math.round((budget * percentage) / 100));

    amountAllocated += amount;

    return {
      platform: item.platform.trim(),
      percentage,
      amount,
    };
  });
}

function normalizeCampaignOutput(
  campaign: GeneratedCampaign,
  input: GenerateCampaignInput,
): GeneratedCampaign {
  const recommendedPlatforms = campaign.recommendedPlatforms
    .map((platform) => platform.trim())
    .filter((platform, index, array) => platform.length > 0 && array.indexOf(platform) === index);

  const normalizedPlatforms =
    recommendedPlatforms.length > 0
      ? recommendedPlatforms
      : campaign.budgetSplit.map((item) => item.platform.trim()).filter(Boolean);

  return {
    campaignTitle: campaign.campaignTitle.trim(),
    headline: campaign.headline.trim(),
    adCopy: campaign.adCopy.trim(),
    caption: campaign.caption.trim(),
    hashtags: normalizeHashtags(campaign.hashtags),
    targetAudienceSuggestion: campaign.targetAudienceSuggestion.trim(),
    recommendedPlatforms: normalizedPlatforms,
    budgetSplit: normalizeBudgetSplit(campaign.budgetSplit, normalizedPlatforms, input.budget),
    contentPlan: campaign.contentPlan.map((day, index) => ({
      day: `Day ${index + 1}`,
      theme: day.theme.trim(),
      captionIdea: day.captionIdea.trim(),
      assetSuggestion: day.assetSuggestion.trim(),
      cta: day.cta.trim(),
    })),
  };
}

function createGenerationResponse(
  campaign: GenerateCampaignResponse,
  source: "ai" | "fallback",
  provider: string,
) {
  const response = NextResponse.json(campaign);
  response.headers.set("x-adgenius-generation-source", source);
  response.headers.set("x-adgenius-generation-provider", provider);
  return response;
}

export async function POST(request: Request) {
  const user = await getRequestUser(request);

  if (!user) {
    return NextResponse.json(
      {
        error: "Unauthorized.",
      },
      { status: 401 },
    );
  }

  const body = (await request.json().catch(() => null)) as unknown;
  const parsedInput = generateCampaignInputSchema.safeParse(body);

  if (!parsedInput.success) {
    return NextResponse.json(
      {
        error: "Invalid campaign request.",
        details: parsedInput.error.flatten(),
      },
      { status: 400 },
    );
  }

  try {
    const client = getOpenAIClient();
    const providerConfig = getGenerationProviderConfig();
    const response = await client.responses.create({
      model: providerConfig.model,
      instructions: SYSTEM_PROMPT,
      input: buildUserPrompt(parsedInput.data),
      text: {
        format: zodTextFormat(generatedCampaignSchema, "generated_campaign"),
      },
    });

    const rawOutput = response.output_text?.trim();

    if (!rawOutput) {
      throw new Error("The AI provider returned an empty or unparseable campaign response.");
    }

    const parsedCampaign = generatedCampaignSchema.parse(JSON.parse(rawOutput));
    const normalizedCampaign = normalizeCampaignOutput(parsedCampaign, parsedInput.data);
    const typedCampaign = generatedCampaignSchema.parse(
      normalizedCampaign,
    ) as GenerateCampaignResponse;

    return createGenerationResponse(typedCampaign, "ai", providerConfig.provider);
  } catch (error) {
    console.error("Campaign generation failed:", error);
    const fallbackCampaign = generateDemoCampaign(parsedInput.data);
    const provider =
      error instanceof Error && error.message.includes("GROQ_API_KEY")
        ? "groq"
        : error instanceof Error && error.message.includes("OPENAI_API_KEY")
          ? "openai"
          : (() => {
              try {
                return getGenerationProviderConfig().provider;
              } catch {
                return "local";
              }
            })();

    if (error instanceof ZodError || error instanceof SyntaxError) {
      console.warn("Falling back to local strategy generator due to invalid AI output.");
    }

    return createGenerationResponse(fallbackCampaign, "fallback", provider);
  }
}
