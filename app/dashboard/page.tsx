import Link from "next/link";

import { CampaignCard } from "@/components/campaign-card";
import { PageShellMotion } from "@/components/page-shell-motion";
import { ProtectedWorkspacePrefetch } from "@/components/ProtectedWorkspacePrefetch";
import { Sidebar } from "@/components/dashboard-sidebar";
import { requireSessionUser } from "@/lib/auth";
import { listCampaignsForUser } from "@/lib/firestore";
import { formatCurrency } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireSessionUser();
  const campaigns = await listCampaignsForUser(user.uid);
  const userLabel = user.email?.split("@")[0] || "there";
  const totalBudget = campaigns.reduce((sum, campaign) => sum + campaign.business.budget, 0);
  const platformCount = new Set(
    campaigns.flatMap((campaign) => campaign.result.recommendedPlatforms),
  ).size;
  const totalContentPosts = campaigns.reduce(
    (sum, campaign) => sum + campaign.result.contentPlan.length,
    0,
  );
  const averageBudget = campaigns.length ? Math.round(totalBudget / campaigns.length) : 0;
  const latestCampaign = campaigns[0];
  const dashboardMetrics = [
    {
      label: "Campaigns",
      value: String(campaigns.length),
      helper: "Live campaign concepts saved",
      delayClass: "",
      valueClassName: "text-[clamp(2.4rem,3.2vw,3.4rem)]",
    },
    {
      label: "Total budget",
      value: formatCurrency(totalBudget),
      helper: "Across all saved strategies",
      delayClass: "reveal-delay-1",
      valueClassName: "text-[clamp(2rem,2.7vw,2.9rem)]",
    },
    {
      label: "Platforms",
      value: String(platformCount),
      helper: "Channels in current mix",
      delayClass: "reveal-delay-2",
      valueClassName: "text-[clamp(2.4rem,3vw,3.2rem)]",
    },
    {
      label: "Avg. budget",
      value: formatCurrency(averageBudget),
      helper: `${totalContentPosts} planned posts mapped`,
      delayClass: "reveal-delay-3",
      valueClassName: "text-[clamp(2rem,2.7vw,2.9rem)]",
    },
  ];

  return (
    <main className="shell py-8 sm:py-10">
      <ProtectedWorkspacePrefetch latestCampaignId={latestCampaign?.id} />
      <PageShellMotion className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <Sidebar current="dashboard" />

        <div className="space-y-6">
          <section className="surface-card-dark reveal-panel overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
                <div className="max-w-3xl">
                  <span className="pill-dark">Dashboard</span>
                  <h1 className="mt-4 max-w-[11ch] text-4xl font-semibold leading-[0.98] text-white sm:text-5xl xl:text-6xl">
                    Campaign momentum at a glance
                  </h1>
                  <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                    Welcome back, {userLabel}. Review your saved campaigns, track rupee
                    budget posture, and keep your best ideas organized in one premium
                    workspace.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 xl:justify-end">
                  <Link href="/generate" className="primary-button-light">
                    New campaign
                  </Link>
                  {latestCampaign ? (
                    <Link
                      href={`/campaign/${latestCampaign.id}`}
                      prefetch
                      className="inline-flex items-center justify-center rounded-full border border-white/14 bg-white/6 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                    >
                      Open latest campaign
                    </Link>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
                {dashboardMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className={`dashboard-metric-card reveal-panel min-h-[204px] ${metric.delayClass}`.trim()}
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-300/90">
                      {metric.label}
                    </p>
                    <p
                      className={`mt-5 font-semibold leading-none text-white ${metric.valueClassName}`.trim()}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-5 max-w-[18ch] text-sm leading-7 text-slate-300/85">
                      {metric.helper}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.16fr_0.84fr]">
            <div className="grid gap-6 2xl:grid-cols-2">
              {campaigns.length ? (
                campaigns.map((campaign) => (
                  <CampaignCard key={campaign.id} campaign={campaign} />
                ))
              ) : (
                <div className="premium-empty-state reveal-panel 2xl:col-span-2">
                  <span className="pill-dark">Empty state</span>
                  <h2 className="mt-4 text-3xl font-semibold text-white">
                    Your campaign library starts with the next brief
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                    Generate your first campaign, save it to Firestore, and this dashboard
                    will turn into your personal strategy archive for India-first campaign
                    ideas.
                  </p>
                  <Link href="/generate" className="primary-button-light mt-6">
                    Create your first campaign
                  </Link>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="insight-card reveal-panel">
                <span className="section-label">Why this workspace matters</span>
                <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
                  <p>
                    The dashboard turns generated AI output into a durable workspace asset
                    instead of leaving it as a one-off conversation.
                  </p>
                  <p>
                    Every saved campaign includes messaging, channels, budget logic, and a
                    seven-day execution plan that is easy to revisit and refine.
                  </p>
                  <p>
                    The interface keeps strategy, history, and campaign detail in one place,
                    which makes the product more useful for real operating teams.
                  </p>
                </div>
              </div>

              <div className="surface-card reveal-panel reveal-delay-1 p-6">
                <span className="section-label">Next best action</span>
                <h2 className="mt-4 text-3xl font-semibold text-slate-950">
                  Spin up another campaign and compare positioning angles
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Use the generator to test a fresh city, a different business type, or a
                  new growth goal while keeping the same premium result layout.
                </p>
                <Link href="/generate" prefetch className="primary-button mt-6">
                  Open generator
                </Link>
              </div>

              <div className="surface-card reveal-panel reveal-delay-2 p-6">
                <span className="section-label">Momentum snapshot</span>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="animated-gradient-bar h-2 rounded-full"
                    style={{
                      width: `${campaigns.length ? Math.min(100, 24 + campaigns.length * 18) : 16}%`,
                    }}
                  />
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="surface-card-muted p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Latest campaign
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">
                      {latestCampaign?.result.campaignTitle || "Waiting for your first brief"}
                    </p>
                  </div>
                  <div className="surface-card-muted p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Content mapped
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">
                      {totalContentPosts} posts
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </PageShellMotion>
    </main>
  );
}
