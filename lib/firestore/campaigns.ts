import "server-only";

import type {
  CampaignRecord,
  GenerateCampaignInput,
  GeneratedCampaign,
  StoredCampaignDocument,
} from "@/types/campaign";
import { storedCampaignDocumentSchema } from "@/types/campaign";
import { getFirebaseAdminDb } from "@/lib/firebase/admin";

const localCampaignStore = new Map<string, CampaignRecord[]>();

function buildSummary(details: GenerateCampaignInput) {
  return `${details.businessName} campaign focused on ${details.goal.toLowerCase()} for ${details.targetAudience}.`;
}

function buildCampaignRecord(id: string, document: StoredCampaignDocument): CampaignRecord {
  return {
    id,
    userId: document.userId,
    status: "Draft",
    createdAt: document.createdAt,
    summary: buildSummary(document),
    business: {
      businessName: document.businessName,
      businessType: document.businessType,
      targetAudience: document.targetAudience,
      location: document.location,
      budget: document.budget,
      goal: document.goal,
    },
    result: {
      campaignTitle: document.campaignTitle,
      headline: document.headline,
      adCopy: document.adCopy,
      caption: document.caption,
      hashtags: document.hashtags,
      targetAudienceSuggestion: document.targetAudienceSuggestion,
      recommendedPlatforms: document.recommendedPlatforms,
      budgetSplit: document.budgetSplit,
      contentPlan: document.contentPlan,
    },
  };
}

function getCampaignCollection(userId: string) {
  return getFirebaseAdminDb()
    .collection("users")
    .doc(userId)
    .collection("campaigns");
}

function getLocalCampaigns(userId: string) {
  return [...(localCampaignStore.get(userId) || [])].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
}

function saveCampaignLocally(
  userId: string,
  business: GenerateCampaignInput,
  result: GeneratedCampaign,
) {
  const createdAt = new Date().toISOString();
  const document: StoredCampaignDocument = {
    userId,
    createdAt,
    ...business,
    ...result,
  };
  const record = buildCampaignRecord(`local-${crypto.randomUUID()}`, document);
  const existing = getLocalCampaigns(userId);
  localCampaignStore.set(userId, [record, ...existing]);
  return record;
}

export async function listCampaignsForUser(userId: string) {
  try {
    const snapshot = await getCampaignCollection(userId).orderBy("createdAt", "desc").get();

    return snapshot.docs.map((doc) =>
      buildCampaignRecord(doc.id, storedCampaignDocumentSchema.parse(doc.data())),
    );
  } catch (error) {
    console.warn("Falling back to local campaign store for list:", error);
    return getLocalCampaigns(userId);
  }
}

export async function getCampaignByIdForUser(userId: string, campaignId: string) {
  try {
    const snapshot = await getCampaignCollection(userId).doc(campaignId).get();

    if (!snapshot.exists) {
      return getLocalCampaigns(userId).find((campaign) => campaign.id === campaignId) || null;
    }

    return buildCampaignRecord(
      snapshot.id,
      storedCampaignDocumentSchema.parse(snapshot.data()),
    );
  } catch (error) {
    console.warn("Falling back to local campaign store for detail:", error);
    return getLocalCampaigns(userId).find((campaign) => campaign.id === campaignId) || null;
  }
}

export async function saveCampaignForUser(
  userId: string,
  business: GenerateCampaignInput,
  result: GeneratedCampaign,
) {
  const createdAt = new Date().toISOString();
  const document: StoredCampaignDocument = {
    userId,
    createdAt,
    ...business,
    ...result,
  };

  try {
    const docRef = getCampaignCollection(userId).doc();
    await docRef.set(document);

    return buildCampaignRecord(docRef.id, document);
  } catch (error) {
    console.warn("Falling back to local campaign store for save:", error);
    return saveCampaignLocally(userId, business, result);
  }
}
