import { z } from "zod";

export const generateCampaignInputSchema = z.object({
  businessName: z.string().trim().min(1, "Business name is required."),
  businessType: z.string().trim().min(1, "Business type is required."),
  targetAudience: z.string().trim().min(1, "Target audience is required."),
  location: z.string().trim().min(1, "Location is required."),
  budget: z.coerce.number().positive("Budget must be greater than 0."),
  goal: z.string().trim().min(1, "Goal is required."),
});

export const budgetAllocationSchema = z.object({
  platform: z.string().trim().min(1),
  percentage: z.number().min(0).max(100),
  amount: z.number().min(0),
});

export const contentPlanDaySchema = z.object({
  day: z.string().trim().min(1),
  theme: z.string().trim().min(1),
  captionIdea: z.string().trim().min(1),
  assetSuggestion: z.string().trim().min(1),
  cta: z.string().trim().min(1),
});

export const generatedCampaignSchema = z.object({
  campaignTitle: z.string().trim().min(1),
  headline: z.string().trim().min(1),
  adCopy: z.string().trim().min(1),
  caption: z.string().trim().min(1),
  hashtags: z.array(z.string().trim().min(1)).min(3).max(10),
  targetAudienceSuggestion: z.string().trim().min(1),
  recommendedPlatforms: z.array(z.string().trim().min(1)).min(1).max(5),
  budgetSplit: z.array(budgetAllocationSchema).min(1).max(5),
  contentPlan: z.array(contentPlanDaySchema).length(7),
});

export const saveCampaignRequestSchema = z.object({
  business: generateCampaignInputSchema,
  result: generatedCampaignSchema,
});

export const storedCampaignDocumentSchema = generateCampaignInputSchema
  .extend({
    userId: z.string().trim().min(1),
    createdAt: z.string().trim().min(1),
  })
  .extend(generatedCampaignSchema.shape);

export type GenerateCampaignInput = z.infer<typeof generateCampaignInputSchema>;
export type BudgetAllocation = z.infer<typeof budgetAllocationSchema>;
export type ContentPlanDay = z.infer<typeof contentPlanDaySchema>;
export type GeneratedCampaign = z.infer<typeof generatedCampaignSchema>;
export type StoredCampaignDocument = z.infer<typeof storedCampaignDocumentSchema>;
export type CampaignStatus = "Draft" | "Active" | "Scheduled";
export type GenerateCampaignResponse = GeneratedCampaign;
export type SaveCampaignRequest = z.infer<typeof saveCampaignRequestSchema>;

export interface CampaignRecord {
  id: string;
  userId: string;
  status: CampaignStatus;
  createdAt: string;
  summary: string;
  business: GenerateCampaignInput;
  result: GeneratedCampaign;
}

export interface CampaignBriefOption {
  id: string;
  label: string;
  summary: string;
  brief: GenerateCampaignInput;
}

export interface SaveCampaignResponse {
  campaign: CampaignRecord;
  message: string;
}
