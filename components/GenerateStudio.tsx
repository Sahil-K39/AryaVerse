"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";

import { CampaignActionBar } from "@/components/campaign-action-bar";
import { useAuth } from "@/components/AuthProvider";
import { CampaignForm } from "@/components/campaign-form";
import { CampaignResult } from "@/components/campaign-result";
import type {
  CampaignBriefOption,
  GenerateCampaignInput,
  GenerateCampaignResponse,
  GeneratedCampaign,
  SaveCampaignResponse,
} from "@/types/campaign";

function GenerationLoadingState() {
  return (
    <div className="studio-preview-panel reveal-panel overflow-hidden p-6 sm:p-8">
      <span className="studio-chip">Generating campaign</span>
      <h3 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
        AdSpark is drafting strategy, creative, and rollout structure
      </h3>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
        Building your headline, ad copy, audience positioning, budget allocation, and
        seven-day content plan now for your market, channels, and rupee budget.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {["Reading brief", "Mapping channels", "Splitting budget", "Planning week one"].map(
          (item) => (
            <span key={item} className="studio-chip">
              {item}
            </span>
          ),
        )}
      </div>

      <div className="mt-8 grid gap-4 xl:grid-cols-[1.02fr_0.98fr]">
        <div className="studio-output-card-dark">
          <div className="skeleton-block h-4 w-28" />
          <div className="skeleton-block mt-5 h-10 w-[92%] rounded-[18px]" />
          <div className="skeleton-block mt-3 h-10 w-[75%] rounded-[18px]" />
          <div className="skeleton-block mt-6 h-4 w-full rounded-[18px]" />
          <div className="skeleton-block mt-3 h-4 w-[94%] rounded-[18px]" />
          <div className="skeleton-block mt-3 h-4 w-[82%] rounded-[18px]" />
        </div>

        <div className="grid gap-4">
          {["Mapping platforms", "Balancing budget", "Sequencing content plan"].map((item) => (
            <div
              key={item}
              className="studio-output-card-dark px-5 py-5"
            >
              <p className="text-sm font-medium text-slate-300">{item}</p>
              <div className="skeleton-block mt-4 h-4 w-full rounded-[18px]" />
              <div className="skeleton-block mt-3 h-4 w-[78%] rounded-[18px]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GenerateStudio({
  initialBrief,
  briefOptions,
}: {
  initialBrief?: GenerateCampaignInput;
  briefOptions?: CampaignBriefOption[];
}) {
  const router = useRouter();
  const { user } = useAuth();
  const [campaign, setCampaign] = useState<GeneratedCampaign | null>(null);
  const [business, setBusiness] = useState<GenerateCampaignInput | null>(initialBrief || null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const buildRequestHeaders = async () => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (user) {
      headers.Authorization = `Bearer ${await user.getIdToken()}`;
    }

    return headers;
  };

  const handleGenerate = async (details: GenerateCampaignInput) => {
    setIsGenerating(true);
    setCampaign(null);
    setBusiness(details);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const response = await fetch("/api/generate-campaign", {
        method: "POST",
        headers: await buildRequestHeaders(),
        body: JSON.stringify(details),
      });

      const payload = (await response.json().catch(() => null)) as
        | GenerateCampaignResponse
        | { error?: string }
        | null;

      if (!response.ok) {
        throw new Error(
          payload && "error" in payload
            ? payload.error || "Unable to generate campaign"
            : "Unable to generate campaign",
        );
      }

      setCampaign(payload as GenerateCampaignResponse);
      setStatusMessage(
        "Campaign ready to review. Save it to the dashboard when you are happy with the direction.",
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong while generating.";
      setErrorMessage(
        message === "Unauthorized."
          ? "Your login session is out of sync. Please sign in again and try generating once more."
          : message,
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!campaign || !business) {
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/save-campaign", {
        method: "POST",
        headers: await buildRequestHeaders(),
        body: JSON.stringify({
          business,
          result: campaign,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | SaveCampaignResponse
        | { message?: string }
        | null;

      if (!response.ok) {
        throw new Error(
          payload && "message" in payload
            ? payload.message || "Unable to save campaign"
            : "Unable to save campaign",
        );
      }

      startTransition(() => {
        router.push(`/campaign/${(payload as SaveCampaignResponse).campaign.id}`);
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong while saving.";
      setErrorMessage(
        message === "Unauthorized."
          ? "Your login session is out of sync. Please sign in again before saving."
          : message,
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <CampaignForm
        onGenerate={handleGenerate}
        isSubmitting={isGenerating}
        initialBrief={initialBrief}
        briefOptions={briefOptions}
      />

      {errorMessage ? (
        <div className="studio-inline-alert studio-inline-alert-error">
          {errorMessage}
        </div>
      ) : null}

      {statusMessage ? (
        <div className="studio-inline-alert studio-inline-alert-success">
          {statusMessage}
        </div>
      ) : null}

      {isGenerating ? (
        <GenerationLoadingState />
      ) : campaign ? (
        <CampaignResult
          campaign={campaign}
          business={business || undefined}
          actions={
            <CampaignActionBar
              campaign={campaign}
              business={business || undefined}
              primaryAction={{
                label: "Save campaign",
                pendingLabel: "Saving...",
                onAction: handleSave,
                disabled: isSaving,
              }}
            />
          }
        />
      ) : (
        <div className="studio-preview-panel reveal-panel overflow-hidden p-8 text-center">
          <span className="studio-chip">Output preview</span>
          <h3 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Your generated campaign will appear here
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            Generate a campaign to populate the premium result cards with a title, creative
            copy, India-ready channel recommendations, rupee budget allocation, and a
            seven-day content plan.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Creative direction", "Channel strategy", "Execution calendar"].map((item) => (
              <div key={item} className="studio-output-card-dark px-4 py-5">
                <p className="text-sm font-medium text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
