import Link from "next/link";

import { GenerateStudio } from "@/components/GenerateStudio";
import { PageShellMotion } from "@/components/page-shell-motion";
import { ProtectedWorkspacePrefetch } from "@/components/ProtectedWorkspacePrefetch";
import { requireSessionUser } from "@/lib/auth";
import { listCampaignsForUser } from "@/lib/firestore";
import { formatCurrency } from "@/lib/utils";
import type { CampaignBriefOption } from "@/types/campaign";

const flowSteps = [
  {
    step: "1. Add brief",
    title: "Enter business details",
    description: "Business name, audience, city, budget, and growth goal.",
  },
  {
    step: "2. Generate",
    title: "Create the campaign",
    description: "The app builds messaging, platform mix, and budget logic.",
  },
  {
    step: "3. Review",
    title: "Inspect strategy",
    description: "See the why behind audience, channels, and optimization score.",
  },
  {
    step: "4. Save and present",
    title: "Store the result",
    description: "Save to the dashboard, reopen later, and export the strategy brief.",
  },
];

const studioOutputs = [
  "Campaign title",
  "Headline",
  "Ad copy",
  "Caption",
  "Hashtags",
  "Audience angle",
  "Platform mix",
  "Budget split",
  "7-day plan",
];

export default async function GeneratePage() {
  const user = await requireSessionUser();
  const campaigns = await listCampaignsForUser(user.uid);
  const initialBrief = campaigns[0]?.business;
  const userLabel = user.email?.split("@")[0] || "team";
  const latestCampaign = campaigns[0];
  const latestBudget = latestCampaign
    ? formatCurrency(latestCampaign.business.budget)
    : formatCurrency(25000);
  const briefOptions: CampaignBriefOption[] = campaigns
    .filter(
      (campaign, index, array) =>
        array.findIndex(
          (entry) =>
            entry.business.businessName === campaign.business.businessName &&
            entry.business.goal === campaign.business.goal &&
            entry.business.location === campaign.business.location,
        ) === index,
    )
    .slice(0, 3)
    .map((campaign) => ({
      id: campaign.id,
      label: campaign.business.businessName,
      summary: `${campaign.business.location} · ${campaign.business.goal}`,
      brief: campaign.business,
    }));

  return (
    <main className="shell py-8 sm:py-10">
      <ProtectedWorkspacePrefetch latestCampaignId={latestCampaign?.id} />
      <PageShellMotion className="space-y-6">
        <section className="studio-stage reveal-panel relative p-6 sm:p-8 xl:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-[48%] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_34%),radial-gradient(circle_at_60%_35%,rgba(255,200,87,0.2),transparent_24%),radial-gradient(circle_at_52%_78%,rgba(15,118,110,0.26),transparent_28%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 top-16 h-48 w-48 rounded-full border border-white/12 bg-white/6 blur-2xl"
          />

          <div className="relative grid gap-8 xl:grid-cols-[1.02fr_0.98fr]">
            <div className="max-w-4xl">
              <span className="pill-dark">Campaign studio</span>
              <h1 className="mt-4 max-w-[12ch] text-4xl font-semibold leading-[0.96] text-white sm:text-5xl xl:text-7xl">
                Shape the next growth story, {userLabel}
              </h1>
              <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
                This workspace is built for creation, not reporting. Frame the business
                brief, let the AI draft the campaign package, then review the message,
                channel mix, and rollout before saving the final strategy into your archive.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/dashboard" prefetch className="primary-button-light">
                  Open dashboard
                </Link>
                {latestCampaign ? (
                  <Link
                    href={`/campaign/${latestCampaign.id}`}
                    prefetch
                    className="inline-flex items-center justify-center rounded-full border border-white/14 bg-white/6 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    Review latest save
                  </Link>
                ) : null}
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Studio mode", "India-first messaging", "Rupee budget logic", "Structured output"].map(
                  (item) => (
                    <span key={item} className="pill-dark">
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="studio-note-card reveal-panel min-h-[220px] sm:col-span-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-300/90">
                  Studio signal board
                </p>
                <p className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] text-white">
                  {studioOutputs.length} campaign assets in one pass
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {studioOutputs.slice(0, 6).map((item) => (
                    <span key={item} className="studio-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="studio-note-card reveal-panel reveal-delay-1">
                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-300/90">
                  Latest brief
                </p>
                <p className="mt-4 text-2xl font-semibold text-white">
                  {latestCampaign?.business.location || "Pick a launch city"}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {latestCampaign?.business.goal ||
                    "Choose one clear business goal to focus the campaign."}
                </p>
                <span className="mt-4 inline-flex rounded-full border border-white/14 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                  {latestBudget}
                </span>
              </div>

              <div className="studio-note-card reveal-panel reveal-delay-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-300/90">
                  Saved inputs
                </p>
                <p className="mt-4 text-5xl font-semibold leading-none text-white">
                  {briefOptions.length}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  reusable brief{briefOptions.length === 1 ? "" : "s"} ready inside the
                  studio rail
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-8 grid gap-4 lg:grid-cols-4">
            {flowSteps.map((item, index) => (
              <div
                key={item.step}
                className={[
                  "studio-flow-row reveal-panel",
                  index === 1 ? "reveal-delay-1" : "",
                  index === 2 ? "reveal-delay-2" : "",
                  index === 3 ? "reveal-delay-3" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                  {item.step}
                </p>
                <h2 className="mt-3 text-xl font-semibold text-white">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
          <aside className="space-y-6 xl:sticky xl:top-24 xl:h-fit">
            <div className="studio-rail reveal-panel overflow-hidden p-6 sm:p-8">
              <span className="section-label">Creative brief director</span>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950">
                Tune the brief before you hit generate
              </h2>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Audience clarity",
                    body: "Use a real buyer signal like age, need, profession, or lifestyle instead of a generic customer label.",
                  },
                  {
                    title: "Local relevance",
                    body: "Add the actual city or area so the message feels grounded and the channel mix can skew local.",
                  },
                  {
                    title: "Single conversion goal",
                    body: "Pick one business outcome first, like bookings, leads, or walk-ins, to keep the campaign sharp.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="studio-output-card p-4">
                    <div className="flex items-start gap-4">
                      <div className="eyebrow-number h-10 w-10 shrink-0">{`0${index + 1}`}</div>
                      <div>
                        <p className="text-base font-semibold text-slate-950">{item.title}</p>
                        <p className="mt-2 text-sm leading-7 text-slate-600">{item.body}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="studio-rail-dark reveal-panel reveal-delay-1 overflow-hidden p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="pill-dark">Recent brief library</span>
                  <h2 className="mt-4 text-3xl font-semibold text-white">
                    Reuse real saved inputs
                  </h2>
                </div>
                <span className="pill-dark">
                  {briefOptions.length} saved brief{briefOptions.length === 1 ? "" : "s"}
                </span>
              </div>

              {briefOptions.length ? (
                <div className="mt-6 space-y-4">
                  {briefOptions.map((option, index) => (
                    <div
                      key={option.id}
                      className={[
                        "studio-output-card-dark reveal-panel",
                        index === 1 ? "reveal-delay-1" : "",
                        index === 2 ? "reveal-delay-2" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-lg font-semibold text-white">{option.label}</p>
                          <p className="mt-1 text-sm text-slate-300">{option.summary}</p>
                        </div>
                        <span className="studio-chip">{formatCurrency(option.brief.budget)}</span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-slate-300">
                        Audience: {option.brief.targetAudience}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-[24px] border border-dashed border-white/18 bg-white/8 p-5 text-sm leading-7 text-slate-300">
                  No saved briefs yet. Generate and save one campaign, and this studio will
                  surface reusable business inputs here.
                </div>
              )}
            </div>
          </aside>

          <div className="space-y-6 reveal-panel reveal-delay-1">
            <div className="studio-canvas reveal-panel overflow-hidden p-6 sm:p-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <span className="section-label">Studio canvas</span>
                  <h2 className="mt-4 text-3xl font-semibold text-slate-950">
                    The campaign engine takes over below
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                    Fill the form, generate the package, review the structured output, and
                    save only when the campaign direction feels right.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Creative direction", "Channel logic", "Budget allocation"].map((item) => (
                    <span key={item} className="studio-chip-light">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <GenerateStudio initialBrief={initialBrief} briefOptions={briefOptions} />
          </div>
        </section>
      </PageShellMotion>
    </main>
  );
}
