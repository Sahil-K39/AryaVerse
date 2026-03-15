import type { ReactNode } from "react";

import { buildCampaignInsights } from "@/lib/campaign-insights";
import { cn, formatCurrency } from "@/lib/utils";
import type { GenerateCampaignInput, GeneratedCampaign } from "@/types/campaign";

interface CampaignResultProps {
  campaign: GeneratedCampaign;
  business?: GenerateCampaignInput;
  actions?: ReactNode;
  className?: string;
}

export function CampaignResult({
  campaign,
  business,
  actions,
  className,
}: CampaignResultProps) {
  const insights = buildCampaignInsights(campaign, business);

  return (
    <section className={cn("space-y-6", className)}>
      <div className="surface-card-dark reveal-panel overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <span className="pill-dark">Campaign output</span>
            <h2 className="mt-4 max-w-4xl text-4xl font-semibold text-white sm:text-5xl">
              {campaign.campaignTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
              Review the generated messaging, distribution mix, budget logic, and seven-day
              rollout plan below.
            </p>
          </div>
          {actions ? <div className="max-w-full">{actions}</div> : null}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {insights.trustSignals.map((signal) => (
            <span key={signal} className="pill-dark">
              {signal}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {insights.analytics.map((metric, index) => (
            <div
              key={metric.label}
              className={cn(
                "dashboard-metric-card min-h-[188px] reveal-panel",
                index === 1 && "reveal-delay-1",
                index === 2 && "reveal-delay-2",
                index === 3 && "reveal-delay-3",
              )}
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate-300/90">
                {metric.label}
              </p>
              <p className="mt-5 text-[clamp(2rem,2.6vw,2.9rem)] font-semibold leading-none text-white">
                {metric.value}
              </p>
              <p className="mt-5 max-w-[19ch] text-sm leading-7 text-slate-300/85">
                {metric.helper}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="feature-card reveal-panel">
          <span className="section-label">Headline</span>
          <p className="mt-4 text-3xl font-semibold leading-tight text-slate-950">
            {campaign.headline}
          </p>
          <div className="mt-5 rounded-[22px] border border-slate-200/80 bg-white/75 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Why this headline
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">{insights.whyHeadline}</p>
          </div>
        </div>

        <div className="feature-card reveal-panel reveal-delay-1">
          <span className="section-label">Target audience</span>
          <p className="mt-4 text-sm leading-8 text-slate-600">
            {campaign.targetAudienceSuggestion}
          </p>
          <div className="mt-5 rounded-[22px] border border-slate-200/80 bg-white/75 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Why this audience
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">{insights.whyAudience}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
        <div className="surface-card reveal-panel p-6">
          <span className="section-label">Optimization layer</span>
          <h3 className="mt-4 text-3xl font-semibold text-slate-950">
            Why this strategy is strong right now
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="surface-card-muted p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Campaign score
              </p>
              <p className="mt-2 text-3xl font-semibold text-slate-950">
                {insights.score}/100
              </p>
              <p className="mt-2 text-sm text-slate-600">{insights.scoreLabel}</p>
            </div>

            <div className="surface-card-muted p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Best platform
              </p>
              <p className="mt-2 text-3xl font-semibold text-slate-950">
                {insights.bestPlatform}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Highest-priority budget and execution channel
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-[24px] border border-amber-200 bg-amber-50/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
              Suggested improvement
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              {insights.suggestedImprovement}
            </p>
          </div>
        </div>

        <div className="surface-card reveal-panel reveal-delay-1 p-6">
          <span className="section-label">Why this platform mix</span>
          <h3 className="mt-4 text-3xl font-semibold text-slate-950">
            The channel plan balances discovery and conversion
          </h3>
          <p className="mt-4 text-sm leading-8 text-slate-600">{insights.whyPlatforms}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {campaign.recommendedPlatforms.map((platform) => (
              <div key={platform} className="surface-card-muted p-4">
                <p className="text-sm font-semibold text-slate-900">{platform}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
        <div className="surface-card reveal-panel p-6">
          <span className="section-label">Ad copy</span>
          <p className="mt-4 text-sm leading-8 text-slate-600">{campaign.adCopy}</p>
        </div>

        <div className="surface-card reveal-panel reveal-delay-1 p-6">
          <span className="section-label">Instagram caption</span>
          <p className="mt-4 text-sm leading-8 text-slate-600">{campaign.caption}</p>
          <div className="mt-5 rounded-[22px] border border-slate-200/80 bg-white/75 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Why this caption
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">{insights.whyCaption}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="surface-card reveal-panel p-6">
          <div className="flex items-center justify-between gap-4">
            <span className="section-label">Hashtags</span>
            <p className="text-sm text-slate-500">{campaign.hashtags.length} suggestions</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {campaign.hashtags.map((hashtag) => (
              <span
                key={hashtag}
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700"
              >
                {hashtag}
              </span>
            ))}
          </div>
          <div className="mt-5 rounded-[22px] border border-slate-200/80 bg-white/75 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Why these hashtags
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">{insights.whyHashtags}</p>
          </div>
        </div>

        <div className="surface-card reveal-panel reveal-delay-1 p-6">
          <div className="flex items-center justify-between">
            <span className="section-label">Budget split</span>
            <p className="text-sm text-slate-500">Suggested allocation</p>
          </div>
          <div className="mt-5 space-y-4">
            {campaign.budgetSplit.map((allocation) => (
              <div key={allocation.platform} className="surface-card-muted p-4">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <p className="font-semibold text-slate-800">{allocation.platform}</p>
                  <p className="text-slate-500">
                    {allocation.percentage}% · {formatCurrency(allocation.amount)}
                  </p>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-200">
                  <div
                    className="h-2 rounded-full bg-[linear-gradient(135deg,#0f766e,#ff8a5b)]"
                    style={{ width: `${allocation.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-[22px] border border-slate-200/80 bg-white/75 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Why this budget split
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">{insights.whyBudget}</p>
          </div>
        </div>
      </div>

      <div className="surface-card reveal-panel p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="section-label">7-day content plan</span>
            <h3 className="mt-4 text-3xl font-semibold text-slate-950">
              Roll out the campaign with a clear week-one cadence
            </h3>
          </div>
          <p className="text-sm text-slate-500">{campaign.contentPlan.length} planned posts</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {campaign.contentPlan.map((day, index) => (
            <div key={`${day.day}-${day.theme}`} className="feature-card reveal-panel p-5">
              <div className="relative">
                <div className="eyebrow-number">{`0${index + 1}`}</div>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="text-lg font-semibold text-slate-950">{day.day}</p>
                  <span className="pill">{day.theme}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{day.captionIdea}</p>

                <div className="mt-4 rounded-[20px] border border-slate-200/80 bg-white/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Asset suggestion
                  </p>
                  <p className="mt-2 text-sm text-slate-700">{day.assetSuggestion}</p>
                </div>

                <p className="mt-4 text-sm font-medium text-slate-700">CTA: {day.cta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
