import type {
  BudgetAllocation,
  CampaignRecord,
  ContentPlanDay,
  GenerateCampaignInput,
} from "@/types/campaign";

export interface DemoBriefOption {
  id: string;
  label: string;
  summary: string;
  brief: GenerateCampaignInput;
}

const buildBudgetSplit = (
  platforms: string[],
  budget: number,
  weights: number[],
): BudgetAllocation[] => {
  return platforms.map((platform, index) => {
    const percentage = weights[index] ?? 0;

    return {
      platform,
      percentage,
      amount: Math.round((budget * percentage) / 100),
    };
  });
};

const buildContentPlan = (
  businessName: string,
  hook: string,
  audience: string,
  location: string,
): ContentPlanDay[] => [
  {
    day: "Day 1",
    theme: "Brand hook",
    captionIdea: `Lead with the promise: ${hook}. Show why ${businessName} matters right now for ${audience}.`,
    assetSuggestion: "Short founder intro reel with text overlays",
    cta: "Tap through to learn more",
  },
  {
    day: "Day 2",
    theme: "Problem and pain point",
    captionIdea: `Spotlight the biggest challenge your audience faces in ${location} and frame ${businessName} as the easy next step.`,
    assetSuggestion: "Carousel explaining the customer pain point",
    cta: "Save this post for later",
  },
  {
    day: "Day 3",
    theme: "Offer breakdown",
    captionIdea: `Break down what is included, what makes the offer different, and who gets the fastest win.`,
    assetSuggestion: "Offer card graphic with three benefit blocks",
    cta: "Message us for pricing",
  },
  {
    day: "Day 4",
    theme: "Social proof",
    captionIdea: `Feature a customer mini-story with a before-and-after angle that feels concrete and believable.`,
    assetSuggestion: "Testimonial tile or client quote screenshot",
    cta: "Reply to claim your spot",
  },
  {
    day: "Day 5",
    theme: "Behind the scenes",
    captionIdea: `Show the process, quality standard, or team ritual that makes ${businessName} feel premium and trustworthy.`,
    assetSuggestion: "Photo dump or day-in-the-life reel",
    cta: "Follow for more insider tips",
  },
  {
    day: "Day 6",
    theme: "FAQ content",
    captionIdea: `Turn one common objection into an educational post that removes friction and makes the purchase feel easier.`,
    assetSuggestion: "Talking-head video with on-screen FAQ text",
    cta: "Comment your question below",
  },
  {
    day: "Day 7",
    theme: "Urgency post",
    captionIdea: `Wrap the week with a strong call to action, limited-time hook, and reminder of the core transformation.`,
    assetSuggestion: "Offer deadline graphic or countdown story",
    cta: "Book now",
  },
];

export const demoBusinessBrief: GenerateCampaignInput = {
  businessName: "Saffron Skin Studio",
  businessType: "Skin & Wellness Clinic",
  targetAudience:
    "women 23-40 in Mumbai looking for trusted skincare, bridal glow treatments, and premium self-care",
  budget: 85000,
  location: "Bandra, Mumbai",
  goal: "Get more appointment bookings",
};

export const mockCampaigns: CampaignRecord[] = [
  {
    id: "saffron-skin-studio-booking-push",
    userId: "demo-user",
    status: "Active",
    createdAt: "2026-03-11T09:30:00.000Z",
    summary:
      "A premium local awareness campaign built to turn Mumbai skincare interest into booked consultations.",
    business: demoBusinessBrief,
    result: {
      campaignTitle: "Saffron Skin Studio Booking Sprint",
      headline: "Turn Mumbai skincare interest into filled appointment slots this week.",
      adCopy:
        "Saffron Skin Studio helps Mumbai clients move from generic self-care to guided facials, bridal skin prep, and premium consultations. This campaign leans into polished visuals, warm authority, and high-intent booking prompts to convert discovery into appointments.",
      caption:
        "Mumbai glow-ups start with the right clinic and a plan that actually fits real schedules. Saffron Skin Studio pairs customised facials with guided skincare routines for professionals and brides-to-be who want visible results without the guesswork.",
      hashtags: [
        "#SaffronSkinStudio",
        "#MumbaiSkincare",
        "#BandraBeauty",
        "#BridalGlowMumbai",
        "#SkinClinicMarketing",
      ],
      targetAudienceSuggestion:
        "Women aged 23-40 in Mumbai who spend on premium beauty, bridal prep, and trusted skin clinics, and respond well to polished expert-led content.",
      recommendedPlatforms: ["Instagram", "Google Search", "WhatsApp Retargeting"],
      budgetSplit: buildBudgetSplit(
        ["Instagram", "Google Search", "WhatsApp Retargeting"],
        85000,
        [45, 35, 20],
      ),
      contentPlan: buildContentPlan(
        "Saffron Skin Studio",
        "expert skincare with a premium clinic feel",
        "busy professionals and brides-to-be",
        "Mumbai",
      ),
    },
  },
  {
    id: "ledgerleaf-advisory-founder-pipeline",
    userId: "demo-user",
    status: "Scheduled",
    createdAt: "2026-03-08T14:10:00.000Z",
    summary:
      "A founder lead-generation campaign for a finance advisory serving growth-stage Indian businesses.",
    business: {
      businessName: "LedgerLeaf Advisory",
      businessType: "CA / Finance Advisory",
      targetAudience: "startup founders and D2C operators with 5-40 employees",
      budget: 160000,
      location: "Bengaluru, Hyderabad, and remote across India",
      goal: "Generate more qualified leads",
    },
    result: {
      campaignTitle: "LedgerLeaf Founder Pipeline",
      headline: "Indian founders move faster when the numbers finally make sense.",
      adCopy:
        "LedgerLeaf Advisory gives growing teams the finance visibility they need before cash flow and compliance become fire drills. The campaign combines founder-focused thought leadership with conversion-heavy search intent to reach operators who have outgrown DIY finance.",
      caption:
        "When revenue is growing but finance still feels reactive, it is time for clarity that helps you lead, not just report. LedgerLeaf Advisory helps Indian founders understand cash flow, runway, compliance, and the next smart move before things get messy.",
      hashtags: [
        "#LedgerLeafAdvisory",
        "#FounderFinanceIndia",
        "#FractionalCFOIndia",
        "#StartupFinance",
        "#B2BLeadGenIndia",
      ],
      targetAudienceSuggestion:
        "Founders, operators, and D2C leaders across India who need clearer reporting, better cash visibility, and senior finance support before hiring in-house.",
      recommendedPlatforms: ["LinkedIn", "Google Search", "YouTube"],
      budgetSplit: buildBudgetSplit(
        ["LinkedIn", "Google Search", "YouTube"],
        160000,
        [40, 40, 20],
      ),
      contentPlan: buildContentPlan(
        "LedgerLeaf Advisory",
        "financial clarity for founders who need decisions fast",
        "founders and operators across India",
        "India",
      ),
    },
  },
  {
    id: "monsoon-brew-weekly-buzz",
    userId: "demo-user",
    status: "Draft",
    createdAt: "2026-03-06T08:00:00.000Z",
    summary:
      "A local footfall campaign designed to turn Pune discovery into repeat cafe visits.",
    business: {
      businessName: "Monsoon Brew House",
      businessType: "Neighbourhood Cafe",
      targetAudience: "students, remote workers, and young professionals",
      budget: 60000,
      location: "Koregaon Park, Pune",
      goal: "Increase store walk-ins",
    },
    result: {
      campaignTitle: "Monsoon Brew House Community Buzz",
      headline: "Give Pune one more reason to make Monsoon Brew House the daily stop.",
      adCopy:
        "Monsoon Brew House is positioned as the neighbourhood cafe for better coffee, strong breakfast traffic, and memorable weekend energy. The messaging focuses on convenience, ambience, and repeatable reasons to stop in.",
      caption:
        "Coffee tastes better when the cafe feels like your corner of the city. Monsoon Brew House is serving specialty brews, quick breakfast plates, and weekend energy built for Pune regulars who want comfort without compromise.",
      hashtags: [
        "#MonsoonBrewHouse",
        "#PuneCafe",
        "#KoregaonPark",
        "#CafeMarketingIndia",
        "#WeekendInPune",
      ],
      targetAudienceSuggestion:
        "Students, remote workers, and nearby professionals in Pune who want a reliable cafe with strong ambience, convenience, and community pull.",
      recommendedPlatforms: ["Instagram", "Google Search", "YouTube Shorts"],
      budgetSplit: buildBudgetSplit(["Instagram", "Google Search", "YouTube Shorts"], 60000, [
        40,
        35,
        25,
      ]),
      contentPlan: buildContentPlan(
        "Monsoon Brew House",
        "coffee, breakfast, and community in one stop",
        "students, remote workers, and local regulars",
        "Pune",
      ),
    },
  },
];

export const featuredCampaign = mockCampaigns[0];

export const demoBriefOptions: DemoBriefOption[] = [
  {
    id: "clinic",
    label: "Clinic demo",
    summary: "Mumbai skincare bookings",
    brief: demoBusinessBrief,
  },
  {
    id: "finance",
    label: "B2B demo",
    summary: "Founder lead generation",
    brief: mockCampaigns[1].business,
  },
  {
    id: "cafe",
    label: "Cafe demo",
    summary: "Pune walk-ins",
    brief: mockCampaigns[2].business,
  },
];
