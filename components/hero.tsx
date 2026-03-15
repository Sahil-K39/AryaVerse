import Link from "next/link";

import { featuredCampaign } from "@/data/mockCampaigns";
import { formatCurrency } from "@/lib/utils";

const heroStats = [
  { label: "Brief to system", value: "90 sec" },
  { label: "Reusable outputs", value: "9" },
  { label: "Planning cadence", value: "7 days" },
];

const studioSignals = [
  "Campaign archive across every brief",
  "INR budget logic mapped automatically",
  "Template-ready playbooks from saved wins",
];

export function Hero() {
  return (
    <section className="shell pb-10 pt-8 sm:pb-14 sm:pt-10">
      <div className="v2-hero-shell reveal-panel">
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <span className="v2-badge">AI campaign operating system for Indian growth teams</span>
            <h1 className="mt-5 max-w-[11ch] text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-[4.7rem]">
              Build, reuse, and optimize campaigns from one premium workspace.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              AdSpark turns one business brief into a launch-ready marketing system with
              messaging, channel mix, INR budget split, content rollout, and the foundation
              for reusable templates across future campaigns.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/signup" className="v2-button">
                Start building campaigns
              </Link>
              <Link href="/generate" className="v2-button-secondary">
                Explore the generator
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {studioSignals.map((item) => (
                <span key={item} className="v2-chip">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="v2-kpi-card">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-300/90">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:pl-4">
            <div className="v2-canvas reveal-panel reveal-delay-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                    Live command center
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">
                    {featuredCampaign.result.campaignTitle}
                  </h2>
                </div>
                <span className="v2-chip">{featuredCampaign.status}</span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-[1.08fr_0.92fr]">
                <div className="v2-mini-card">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                    Current campaign
                  </p>
                  <p className="mt-3 text-lg font-semibold leading-snug text-white">
                    {featuredCampaign.result.headline}
                  </p>
                </div>

                <div className="v2-mini-card">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                    Campaign budget
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-white">
                    {formatCurrency(featuredCampaign.business.budget)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {featuredCampaign.result.recommendedPlatforms.map((platform) => (
                  <span key={platform} className="v2-chip">
                    {platform}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="v2-mini-card">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                    Reuse path
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    Save this structure as a high-conviction template for the next clinic,
                    launch city, or seasonal offer.
                  </p>
                </div>

                <div className="v2-mini-card">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                    Optimization cue
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    Keep Search intent strong when the goal is appointments, then use
                    Instagram and WhatsApp to widen trust and follow-up.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
              <div className="v2-section-card reveal-panel reveal-delay-2 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  This week
                </p>
                <p className="mt-3 text-4xl font-semibold text-slate-950">
                  {featuredCampaign.result.contentPlan.length} posts
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Education, proof, offer, FAQ, and urgency content mapped in one workflow.
                </p>
              </div>

              <div className="v2-section-card reveal-panel reveal-delay-3 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  What gets generated
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    "Ad copy",
                    "Caption",
                    "Hashtags",
                    "Audience angle",
                    "Platform mix",
                    "Budget split",
                  ].map((item) => (
                    <div key={item} className="rounded-[18px] border border-slate-200/80 bg-white/85 px-3 py-3 text-sm font-medium text-slate-800">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
