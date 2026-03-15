import type {
  BudgetAllocation,
  ContentPlanDay,
  GenerateCampaignInput,
  GenerateCampaignResponse,
} from "@/types/campaign";
import { generatedCampaignSchema } from "@/types/campaign";

type GoalStrategy = {
  titleSuffix: string;
  headline: (input: GenerateCampaignInput) => string;
  adCopy: (input: GenerateCampaignInput) => string;
  caption: (input: GenerateCampaignInput) => string;
  platforms: string[];
  weights: number[];
  urgencyCta: string;
};

function getPrimaryLocation(location: string) {
  return location.split(",")[0]?.trim() || location.trim();
}

function toHashtag(value: string) {
  const cleaned = value
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");

  return cleaned ? `#${cleaned}` : "";
}

function normalizeWeights(weights: number[]) {
  const total = weights.reduce((sum, value) => sum + value, 0);

  if (!total) {
    return weights.map(() => 0);
  }

  return weights.map((value) => value / total);
}

function buildBudgetSplit(
  platforms: string[],
  budget: number,
  weights: number[],
): BudgetAllocation[] {
  const normalizedWeights = normalizeWeights(weights);
  let allocatedAmount = 0;
  let allocatedPercentage = 0;

  return platforms.map((platform, index) => {
    const isLast = index === platforms.length - 1;
    const percentage = isLast
      ? Math.max(0, 100 - allocatedPercentage)
      : Math.round((normalizedWeights[index] || 0) * 100);
    const amount = isLast
      ? Math.max(0, budget - allocatedAmount)
      : Math.round(budget * (normalizedWeights[index] || 0));

    allocatedPercentage += percentage;
    allocatedAmount += amount;

    return {
      platform,
      percentage,
      amount,
    };
  });
}

function buildContentPlan(
  input: GenerateCampaignInput,
  strategy: GoalStrategy,
): ContentPlanDay[] {
  const city = getPrimaryLocation(input.location);

  return [
    {
      day: "Day 1",
      theme: "Brand introduction",
      captionIdea: `Introduce ${input.businessName} with a clean promise for ${input.targetAudience} in ${city}, and make the transformation feel immediate and local.`,
      assetSuggestion: "Founder-led reel or polished intro carousel",
      cta: "Follow for the full offer breakdown",
    },
    {
      day: "Day 2",
      theme: "Pain point",
      captionIdea: `Call out the biggest frustration your audience faces before choosing a ${input.businessType.toLowerCase()} in ${input.location}, then position ${input.businessName} as the easier next step.`,
      assetSuggestion: "Pain-point carousel with bold text overlays",
      cta: "Save this post if it sounds familiar",
    },
    {
      day: "Day 3",
      theme: "Offer spotlight",
      captionIdea: `Break down the offer, expected outcome, and what makes ${input.businessName} feel worth paying attention to right now.`,
      assetSuggestion: "Static offer card or service explainer video",
      cta: "Message us for details",
    },
    {
      day: "Day 4",
      theme: "Trust builder",
      captionIdea: `Show proof, credibility, or a customer-style story that makes the business feel premium, reliable, and easy to choose.`,
      assetSuggestion: "Testimonial graphic or before-after proof post",
      cta: "Tap to explore the offer",
    },
    {
      day: "Day 5",
      theme: "Behind the scenes",
      captionIdea: `Open up the process, quality standard, or team personality that makes ${input.businessName} memorable beyond price.`,
      assetSuggestion: "Day-in-the-life reel or studio walkthrough",
      cta: "Send this to someone who would love it",
    },
    {
      day: "Day 6",
      theme: "FAQ and objection handling",
      captionIdea: `Answer one hesitation your audience has around ${input.goal.toLowerCase()} and remove the friction with a simple explanation.`,
      assetSuggestion: "Talking-head FAQ reel or infographic post",
      cta: "Comment your biggest question",
    },
    {
      day: "Day 7",
      theme: "Action push",
      captionIdea: `Close the week with urgency, a clear next step, and a reminder of why now is the right time to choose ${input.businessName}.`,
      assetSuggestion: "Countdown story set or final call-to-action graphic",
      cta: strategy.urgencyCta,
    },
  ];
}

function buildHashtags(input: GenerateCampaignInput) {
  const city = getPrimaryLocation(input.location);
  const tags = [
    toHashtag(input.businessName),
    toHashtag(city),
    toHashtag(input.businessType),
    toHashtag(input.goal),
    "#SmallBusinessMarketing",
    "#IndiaBusiness",
    "#GrowthCampaign",
  ].filter(Boolean);

  return Array.from(new Set(tags)).slice(0, 7);
}

const goalStrategyMap: Record<string, GoalStrategy> = {
  "Get more appointment bookings": {
    titleSuffix: "Booking Sprint",
    headline: (input) =>
      `Turn ${getPrimaryLocation(input.location)} interest into confirmed bookings for ${input.businessName}.`,
    adCopy: (input) =>
      `${input.businessName} needs a focused appointment push that turns attention into booked slots, not just likes. This campaign targets ${input.targetAudience} with trust-building creative, local relevance, and a simple booking path that fits a realistic Indian small-business budget.`,
    caption: (input) =>
      `${input.businessName} is built for people in ${input.location} who want a better experience without the guesswork. This campaign highlights the offer, builds trust fast, and gives the audience a clear reason to book now instead of waiting.`,
    platforms: ["Instagram", "Google Search", "WhatsApp Retargeting"],
    weights: [45, 35, 20],
    urgencyCta: "Book your slot now",
  },
  "Generate more qualified leads": {
    titleSuffix: "Lead Engine",
    headline: (input) =>
      `Reach high-intent buyers in ${input.location} and turn attention into qualified leads.`,
    adCopy: (input) =>
      `${input.businessName} needs messaging that filters for serious buyers instead of casual browsers. This campaign focuses on authority, clearer positioning, and conversion-ready channels so ${input.targetAudience} can move from curiosity to inquiry quickly.`,
    caption: (input) =>
      `The right campaign does more than create noise. For ${input.businessName}, the goal is to attract better-fit prospects in ${input.location}, answer the questions that block action, and guide them toward a confident first conversation.`,
    platforms: ["LinkedIn", "Google Search", "YouTube"],
    weights: [40, 40, 20],
    urgencyCta: "Book a consultation",
  },
  "Increase store walk-ins": {
    titleSuffix: "Footfall Boost",
    headline: (input) =>
      `Give ${getPrimaryLocation(input.location)} one strong reason to walk into ${input.businessName} this week.`,
    adCopy: (input) =>
      `${input.businessName} should show up like a local favorite, not just another listing. This campaign builds weekly footfall by pairing local discovery content with practical reasons to visit, strong neighborhood relevance, and timely calls to action.`,
    caption: (input) =>
      `${input.businessName} has the ingredients for repeat local traffic. The campaign focuses on awareness, familiarity, and reasons to stop by now, especially for ${input.targetAudience} around ${input.location}.`,
    platforms: ["Instagram", "Google Search", "YouTube Shorts"],
    weights: [45, 30, 25],
    urgencyCta: "Visit us this week",
  },
  "Boost online orders": {
    titleSuffix: "Online Order Push",
    headline: (input) =>
      `Turn product discovery into more online orders for ${input.businessName}.`,
    adCopy: (input) =>
      `${input.businessName} needs creative that moves from interest to checkout with less friction. This campaign balances product storytelling, conversion intent, and remarketing-friendly channels so ${input.targetAudience} can discover, trust, and order faster.`,
    caption: (input) =>
      `For ${input.businessName}, the fastest wins come from showing the product clearly, explaining why it matters, and removing hesitation before checkout. This plan is designed to turn attention into repeatable online demand.`,
    platforms: ["Instagram", "Facebook", "Google Search"],
    weights: [45, 25, 30],
    urgencyCta: "Order now",
  },
  "Build local brand awareness": {
    titleSuffix: "Awareness Wave",
    headline: (input) =>
      `Make ${input.businessName} the local name people remember first in ${getPrimaryLocation(input.location)}.`,
    adCopy: (input) =>
      `${input.businessName} needs a campaign that makes the brand feel visible, credible, and easy to remember. This plan uses repeat exposure, clean storytelling, and platform mix discipline to build awareness with the right local audience.`,
    caption: (input) =>
      `Strong local brands win because they stay visible and consistent. This campaign helps ${input.businessName} build familiarity in ${input.location} with content that feels polished, relevant, and easy to share.`,
    platforms: ["Instagram", "YouTube", "Facebook"],
    weights: [50, 25, 25],
    urgencyCta: "Follow and stay updated",
  },
  "Generate more WhatsApp leads": {
    titleSuffix: "WhatsApp Lead Funnel",
    headline: (input) =>
      `Move ${getPrimaryLocation(input.location)} prospects from scrolling to WhatsApp conversations fast.`,
    adCopy: (input) =>
      `${input.businessName} can convert more demand by reducing steps between interest and response. This campaign uses simple hooks, proof-driven creatives, and WhatsApp-friendly calls to action so ${input.targetAudience} can message with less hesitation.`,
    caption: (input) =>
      `When people want answers quickly, the easiest path usually wins. This campaign helps ${input.businessName} turn local interest into WhatsApp conversations with stronger hooks, clearer benefits, and a direct response path.`,
    platforms: ["Instagram", "WhatsApp Retargeting", "Google Search"],
    weights: [45, 25, 30],
    urgencyCta: "Message us on WhatsApp",
  },
};

function getGoalStrategy(goal: string): GoalStrategy {
  return (
    goalStrategyMap[goal] || {
      titleSuffix: "Growth Sprint",
      headline: (input) =>
        `Turn attention in ${getPrimaryLocation(input.location)} into measurable growth for ${input.businessName}.`,
      adCopy: (input) =>
        `${input.businessName} needs a clear, practical campaign that matches the audience, budget, and market opportunity. This plan balances awareness, persuasion, and conversion so the brand can show momentum quickly.`,
      caption: (input) =>
        `${input.businessName} deserves marketing that feels sharp, relevant, and easy to act on. This campaign gives the brand a focused weekly plan designed for Indian small-business growth.`,
      platforms: ["Instagram", "Google Search", "WhatsApp Retargeting"],
      weights: [40, 35, 25],
      urgencyCta: "Get started today",
    }
  );
}

export function generateDemoCampaign(
  input: GenerateCampaignInput,
): GenerateCampaignResponse {
  const strategy = getGoalStrategy(input.goal);
  const budgetSplit = buildBudgetSplit(strategy.platforms, input.budget, strategy.weights);
  const generatedCampaign: GenerateCampaignResponse = {
    campaignTitle: `${input.businessName} ${strategy.titleSuffix}`,
    headline: strategy.headline(input),
    adCopy: strategy.adCopy(input),
    caption: strategy.caption(input),
    hashtags: buildHashtags(input),
    targetAudienceSuggestion: `Focus on ${input.targetAudience} in ${input.location}, especially people already comparing options and most likely to respond to local proof, premium presentation, and a clear next step.`,
    recommendedPlatforms: strategy.platforms,
    budgetSplit,
    contentPlan: buildContentPlan(input, strategy),
  };

  return generatedCampaignSchema.parse(generatedCampaign);
}
