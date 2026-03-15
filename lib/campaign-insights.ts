import type {
  BudgetAllocation,
  GenerateCampaignInput,
  GeneratedCampaign,
} from "@/types/campaign";
import { formatCurrency } from "@/lib/utils";

export interface CampaignInsightMetric {
  label: string;
  value: string;
  helper: string;
}

export interface CampaignInsights {
  score: number;
  scoreLabel: string;
  bestPlatform: string;
  trustSignals: string[];
  suggestedImprovement: string;
  whyHeadline: string;
  whyAudience: string;
  whyPlatforms: string;
  whyBudget: string;
  whyCaption: string;
  whyHashtags: string;
  analytics: CampaignInsightMetric[];
}

function getGoalProfile(goal: string) {
  if (goal === "Generate more qualified leads" || goal === "Generate more WhatsApp leads") {
    return "Lead capture";
  }

  if (goal === "Get more appointment bookings") {
    return "Booking conversion";
  }

  if (goal === "Increase store walk-ins") {
    return "Footfall growth";
  }

  if (goal === "Boost online orders") {
    return "Purchase intent";
  }

  return "Brand growth";
}

function getTopBudgetAllocation(budgetSplit: BudgetAllocation[]) {
  return [...budgetSplit].sort((left, right) => right.percentage - left.percentage)[0];
}

function calculateCampaignScore(
  campaign: GeneratedCampaign,
  business?: GenerateCampaignInput,
) {
  let score = 72;
  const totalPercentage = campaign.budgetSplit.reduce(
    (sum, allocation) => sum + allocation.percentage,
    0,
  );

  if (campaign.contentPlan.length === 7) {
    score += 7;
  }

  if (campaign.recommendedPlatforms.length >= 2 && campaign.recommendedPlatforms.length <= 4) {
    score += 5;
  }

  if (campaign.hashtags.length >= 5 && campaign.hashtags.length <= 8) {
    score += 4;
  }

  if (Math.abs(totalPercentage - 100) <= 1) {
    score += 5;
  }

  if (campaign.headline.length >= 28 && campaign.headline.length <= 90) {
    score += 3;
  }

  if (campaign.adCopy.length >= 120 && campaign.adCopy.length <= 340) {
    score += 2;
  }

  if (campaign.targetAudienceSuggestion.length >= 85) {
    score += 3;
  }

  if (business?.location?.includes(",")) {
    score += 2;
  }

  return Math.min(97, score);
}

function getScoreLabel(score: number) {
  if (score >= 92) {
    return "Highly aligned";
  }

  if (score >= 86) {
    return "Well aligned";
  }

  if (score >= 80) {
    return "Solid foundation";
  }

  return "Needs refinement";
}

function getAudienceReason(business: GenerateCampaignInput | undefined) {
  if (!business) {
    return "The audience suggestion stays focused on the people most likely to move quickly from discovery to action.";
  }

  return `The audience is anchored around ${business.targetAudience} in ${business.location}, because that group is the most likely to respond fast to ${business.goal.toLowerCase()}.`;
}

function getPlatformReason(
  campaign: GeneratedCampaign,
  business: GenerateCampaignInput | undefined,
  bestPlatform: string,
) {
  const businessGoal = business?.goal.toLowerCase() || "conversion";

  return `${bestPlatform} leads the mix because it offers the strongest path from attention to ${businessGoal}, while the other channels balance discovery, intent capture, and remarketing.`;
}

function getBudgetReason(
  campaign: GeneratedCampaign,
  business: GenerateCampaignInput | undefined,
  bestPlatform: string,
) {
  const secondPlatform = campaign.budgetSplit
    .filter((allocation) => allocation.platform !== bestPlatform)
    .sort((left, right) => right.percentage - left.percentage)[0]?.platform;

  if (!secondPlatform) {
    return `The budget leans into ${bestPlatform} because it is the clearest primary channel for this campaign goal.`;
  }

  return `The budget puts the heaviest weight behind ${bestPlatform} for scale, while ${secondPlatform} supports higher-intent follow-through within a realistic ${business ? formatCurrency(business.budget) : "campaign"} budget.`;
}

function getCaptionReason(campaign: GeneratedCampaign) {
  return "The caption is written to feel native on Instagram, with a stronger story arc than the ad copy so it can support both paid and organic posting.";
}

function getHashtagReason(campaign: GeneratedCampaign, business?: GenerateCampaignInput) {
  const cityLabel = business?.location?.split(",")[0]?.trim();

  return cityLabel
    ? `The hashtag set blends brand, city, and category intent so the campaign can feel local to ${cityLabel} while still surfacing broader discovery signals.`
    : "The hashtag set blends brand and category intent so the campaign can support both local discovery and broader relevance.";
}

function getSuggestedImprovement(
  business: GenerateCampaignInput | undefined,
  bestPlatform: string,
) {
  if (!business) {
    return `Test one sharper ${bestPlatform} creative angle with a stronger proof or offer hook to improve response quality.`;
  }

  return `Add one city-specific offer or proof-driven creative on ${bestPlatform} to make ${business.goal.toLowerCase()} feel even more immediate for ${business.location}.`;
}

export function buildCampaignInsights(
  campaign: GeneratedCampaign,
  business?: GenerateCampaignInput,
): CampaignInsights {
  const score = calculateCampaignScore(campaign, business);
  const topAllocation = getTopBudgetAllocation(campaign.budgetSplit);
  const bestPlatform = topAllocation?.platform
    || campaign.recommendedPlatforms[0]
    || "Instagram";
  const goalProfile = getGoalProfile(business?.goal || "");

  return {
    score,
    scoreLabel: getScoreLabel(score),
    bestPlatform,
    trustSignals: [
      "India-first strategy",
      "Structured output",
      `${bestPlatform} lead channel`,
      `${campaign.contentPlan.length}-day rollout`,
    ],
    suggestedImprovement: getSuggestedImprovement(business, bestPlatform),
    whyHeadline:
      "The headline is short, outcome-led, and city-aware so it can work across ads, landing copy, and channel-first campaign rollouts.",
    whyAudience: getAudienceReason(business),
    whyPlatforms: getPlatformReason(campaign, business, bestPlatform),
    whyBudget: getBudgetReason(campaign, business, bestPlatform),
    whyCaption: getCaptionReason(campaign),
    whyHashtags: getHashtagReason(campaign, business),
    analytics: [
      {
        label: "Strategy score",
        value: `${score}/100`,
        helper: getScoreLabel(score),
      },
      {
        label: "Channels selected",
        value: String(campaign.recommendedPlatforms.length),
        helper: `${goalProfile} mapped across the selected platforms`,
      },
      {
        label: "Primary allocation",
        value: `${topAllocation?.percentage || 0}%`,
        helper: topAllocation
          ? `${topAllocation.platform} · ${formatCurrency(topAllocation.amount)}`
          : "Budget distribution pending",
      },
      {
        label: "Content cadence",
        value: `${campaign.contentPlan.length} days`,
        helper: "One planned content beat for each day in week one",
      },
    ],
  };
}

export function buildCampaignExportText(
  campaign: GeneratedCampaign,
  business?: GenerateCampaignInput,
) {
  const insights = buildCampaignInsights(campaign, business);
  const budgetLines = campaign.budgetSplit
    .map(
      (allocation) =>
        `- ${allocation.platform}: ${allocation.percentage}% (${formatCurrency(allocation.amount)})`,
    )
    .join("\n");
  const contentLines = campaign.contentPlan
    .map(
      (day) =>
        `${day.day}: ${day.theme}\n  Caption idea: ${day.captionIdea}\n  Asset: ${day.assetSuggestion}\n  CTA: ${day.cta}`,
    )
    .join("\n\n");

  return [
    `AdSpark Campaign Export`,
    ``,
    `Campaign title: ${campaign.campaignTitle}`,
    business ? `Business: ${business.businessName}` : "",
    business ? `Business type: ${business.businessType}` : "",
    business ? `Goal: ${business.goal}` : "",
    business ? `Location: ${business.location}` : "",
    business ? `Budget: ${formatCurrency(business.budget)}` : "",
    ``,
    `Headline: ${campaign.headline}`,
    ``,
    `Ad copy:`,
    campaign.adCopy,
    ``,
    `Instagram caption:`,
    campaign.caption,
    ``,
    `Hashtags: ${campaign.hashtags.join(" ")}`,
    ``,
    `Target audience suggestion:`,
    campaign.targetAudienceSuggestion,
    ``,
    `Recommended platforms: ${campaign.recommendedPlatforms.join(", ")}`,
    ``,
    `Budget split:`,
    budgetLines,
    ``,
    `Optimization insight:`,
    `- Campaign score: ${insights.score}/100 (${insights.scoreLabel})`,
    `- Best platform: ${insights.bestPlatform}`,
    `- Suggested improvement: ${insights.suggestedImprovement}`,
    ``,
    `7-day content plan:`,
    contentLines,
  ]
    .filter(Boolean)
    .join("\n");
}
