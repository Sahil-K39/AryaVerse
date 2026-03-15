import Link from "next/link";

import type { CampaignRecord } from "@/types/campaign";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

const statusClasses: Record<CampaignRecord["status"], string> = {
  Active: "bg-emerald-500 text-white shadow-[0_12px_24px_rgba(16,185,129,0.28)]",
  Scheduled: "bg-amber-400 text-slate-950 shadow-[0_12px_24px_rgba(245,158,11,0.18)]",
  Draft: "bg-slate-950 text-white shadow-[0_12px_24px_rgba(15,23,42,0.18)]",
};

export function CampaignCard({ campaign }: { campaign: CampaignRecord }) {
  return (
    <article className="feature-card reveal-panel group flex h-full flex-col p-0">
      <div className="relative overflow-hidden rounded-t-[28px] border-b border-slate-200/70 px-6 py-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(15,118,110,0.12),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(255,138,91,0.12),transparent_24%)]" />
        <div className="relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-3">
              <span className="section-label whitespace-nowrap">
                {campaign.business.businessType}
              </span>
              <h3 className="max-w-xl text-[clamp(2.1rem,4.5vw,3rem)] font-semibold leading-[1.04] text-slate-950">
                {campaign.result.campaignTitle}
              </h3>
            </div>
            <span
              className={cn(
                "self-start rounded-full px-3 py-1 text-xs font-semibold",
                statusClasses[campaign.status],
              )}
            >
              {campaign.status}
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-600">{campaign.summary}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 py-6">
        <div className="flex flex-wrap gap-2">
          {campaign.result.recommendedPlatforms.map((platform) => (
            <span key={platform} className="pill">
              {platform}
            </span>
          ))}
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          <div className="insight-card min-h-[148px] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Budget
            </p>
            <p className="mt-3 break-words text-[clamp(2rem,4vw,2.6rem)] font-semibold leading-none text-slate-950">
              {formatCurrency(campaign.business.budget)}
            </p>
          </div>
          <div className="insight-card min-h-[148px] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Created
            </p>
            <p className="mt-3 text-[clamp(1.9rem,3.7vw,2.4rem)] font-semibold leading-[1.08] text-slate-950">
              {formatDate(campaign.createdAt)}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[24px] border border-slate-200/80 bg-slate-50/90 px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Business
          </p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <p className="text-sm font-medium leading-7 text-slate-700">
              {campaign.business.businessName}
            </p>
            <p className="text-sm leading-7 text-slate-500">{campaign.business.goal}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-slate-200/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-7 text-slate-500">
            Open the full India-first strategy breakdown
          </p>
          <Link href={`/campaign/${campaign.id}`} className="primary-button w-full sm:w-auto">
            View campaign
          </Link>
        </div>
      </div>
    </article>
  );
}
