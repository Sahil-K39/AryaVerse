"use client";

import { useState } from "react";

import { buildCampaignExportText } from "@/lib/campaign-insights";
import { slugify } from "@/lib/utils";
import type { GenerateCampaignInput, GeneratedCampaign } from "@/types/campaign";

interface CampaignActionBarProps {
  campaign: GeneratedCampaign;
  business?: GenerateCampaignInput;
  primaryAction?: {
    label: string;
    pendingLabel: string;
    onAction: () => Promise<void> | void;
    disabled?: boolean;
  };
}

export function CampaignActionBar({
  campaign,
  business,
  primaryAction,
}: CampaignActionBarProps) {
  const [helperMessage, setHelperMessage] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);

  const exportText = buildCampaignExportText(campaign, business);

  const handleExport = () => {
    const blob = new Blob([exportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${slugify(campaign.campaignTitle || "campaign")}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setHelperMessage("Campaign exported as a text brief.");
  };

  const handleShare = async () => {
    const sharePayload = {
      title: campaign.campaignTitle,
      text: exportText,
    };

    setIsSharing(true);

    try {
      if (navigator.share) {
        await navigator.share(sharePayload);
        setHelperMessage("Campaign share sheet opened.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(exportText);
        setHelperMessage("Campaign copied to clipboard.");
      } else {
        setHelperMessage("Sharing is not available in this browser.");
      }
    } catch {
      setHelperMessage("Share was cancelled.");
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="flex max-w-full flex-col items-start gap-3">
      <div className="flex flex-wrap gap-3">
        {primaryAction ? (
          <button
            type="button"
            className="primary-button"
            onClick={primaryAction.onAction}
            disabled={primaryAction.disabled}
          >
            {primaryAction.disabled ? primaryAction.pendingLabel : primaryAction.label}
          </button>
        ) : null}

        <button type="button" className="secondary-button" onClick={handleExport}>
          Export campaign
        </button>

        <button
          type="button"
          className="secondary-button"
          onClick={handleShare}
          disabled={isSharing}
        >
          {isSharing ? "Sharing..." : "Share summary"}
        </button>
      </div>

      {helperMessage ? (
        <p className="text-sm text-slate-300">{helperMessage}</p>
      ) : (
        <p className="text-sm text-slate-300">
          Export a text brief or share a summary instantly with your team.
        </p>
      )}
    </div>
  );
}
