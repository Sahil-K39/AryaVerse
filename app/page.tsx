import Link from "next/link";

import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { featuredCampaign, mockCampaigns } from "@/data/mockCampaigns";
import { formatCurrency } from "@/lib/utils";

const trustLabels = [
  "Clinics",
  "D2C brands",
  "Agency teams",
  "Coaches",
  "Local cafes",
  "Multi-location brands",
  "Finance advisors",
  "Service businesses",
];

const whyCards = [
  {
    title: "Brief in, operating system out",
    description:
      "You enter a few business details and AdSpark builds the full launch kit instead of giving you a single block of generic AI text.",
  },
  {
    title: "Built for India-first growth",
    description:
      "The product thinks in rupee budgets, local cities, WhatsApp retargeting, Instagram demand, and Google Search intent from the start.",
  },
  {
    title: "Designed to grow into multi-brand workflows",
    description:
      "What works for one founder today can become a reusable playbook for multiple brands, locations, or client accounts tomorrow.",
  },
];

const workspaceCards = [
  {
    eyebrow: "All campaigns in one place",
    title: "Centralize every campaign, brief, and rollout in one operating dashboard",
    description:
      "Keep saved strategies, channel mixes, budget logic, and seven-day rollouts in one protected workspace so one founder or one client team never loses momentum.",
    current:
      "Today: the dashboard keeps every saved campaign in one searchable archive, ready to reopen, compare, and refine.",
    next:
      "V2 direction: organize campaigns by brand, city, offer, or client workspace without rebuilding your process from scratch.",
    highlights: ["Saved campaign archive", "Cross-brief comparison", "Single source of truth"],
  },
  {
    eyebrow: "Turn winning campaigns into reusable templates",
    title: "Turn high-conviction campaigns into repeatable templates",
    description:
      "AdSpark already lets you bring saved briefs back into the generator. In V2, that grows into reusable playbooks for launches, offers, locations, and audience angles.",
    current:
      "Today: you can bring real saved business inputs back into the generator and keep proven messaging close.",
    next:
      "V2 direction: save whole campaign structures as templates so new businesses or client accounts start from what already works.",
    highlights: ["Saved brief reuse", "Offer-based playbooks", "Faster location variants"],
  },
  {
    eyebrow: "Automated optimizations for every next campaign",
    title: "Let the system recommend sharper channels, budgets, and rollout logic",
    description:
      "Each generated campaign already carries optimization thinking around audience fit, channel priority, and INR allocation so every next draft gets smarter.",
    current:
      "Today: the generator maps platform suggestions, audience direction, and INR budget splits based on the brief.",
    next:
      "V2 direction: extend that logic into repeatable optimization rules that can be applied across multiple brands or client campaigns.",
    highlights: ["AI platform logic", "INR budget mapping", "Goal-aware rollout cadence"],
  },
];

const automationRules = [
  {
    step: "Rule 01",
    title: "Bias the mix toward intent when budgets are tight",
    description:
      "When the brief is conversion-led and spend is limited, the system pushes higher-intent channels and follow-up paths earlier in the mix.",
  },
  {
    step: "Rule 02",
    title: "Reuse structures that already proved persuasive",
    description:
      "Winning launches become starting points for the next location, client, or offer instead of rewriting every campaign from zero.",
  },
  {
    step: "Rule 03",
    title: "Match the content cadence to the business model",
    description:
      "Appointment-driven businesses get trust and booking triggers, while product-led offers lean more heavily into proof, urgency, and retention.",
  },
];

const controlPanels = [
  {
    label: "Campaign command center",
    title: "See every brand or client motion in one place",
    description:
      "AdSpark V2 is designed to evolve from one-founder campaign planning into a cleaner control tower for multiple businesses and teams.",
  },
  {
    label: "Template library",
    title: "Store the angles that win and bring them forward",
    description:
      "Campaign language, offer logic, and channel structures can turn into reusable building blocks instead of one-off outputs.",
  },
  {
    label: "Optimization engine",
    title: "Automate the decisions you repeat every week",
    description:
      "Budget logic, platform priority, and rollout sequencing are the first layer of automations that make the system feel smarter over time.",
  },
];

const resultStats = [
  {
    label: "Campaign assets",
    value: "9",
    helper: "from headline to rollout plan",
  },
  {
    label: "Primary channels",
    value: String(featuredCampaign.result.recommendedPlatforms.length),
    helper: "selected for one business brief",
  },
  {
    label: "Mapped budget",
    value: formatCurrency(featuredCampaign.business.budget),
    helper: "split automatically across the mix",
  },
];

export default function HomePage() {
  return (
    <main className="pb-20">
      <Navbar />
      <Hero />

      <section className="shell py-4 sm:py-6">
        <div className="v2-logo-band reveal-panel">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Built for teams running growth without a full marketing department
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                AdSpark fits the businesses that need campaigns to move fast, look polished,
                and stay practical.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {trustLabels.map((label) => (
                <span key={label} className="studio-chip-light">
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="shell py-8 sm:py-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="reveal-panel">
            <span className="section-label">Why AdSpark</span>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold text-slate-950 sm:text-5xl">
              Designed like a real AI ads product, not a prompt wrapper
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
              The site is inspired by the kind of product marketing you see on modern AI ads
              platforms, but the workflow is tuned for your campaign generator and small-business use case.
            </p>
          </div>

          <Link href="/signup" className="v2-button reveal-panel">
            Create your workspace
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {whyCards.map((card, index) => (
            <article
              key={card.title}
              className={[
                "v2-feature-card reveal-panel",
                index === 1 ? "reveal-delay-1" : "",
                index === 2 ? "reveal-delay-2" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="eyebrow-number">{`0${index + 1}`}</div>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">{card.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="workspace" className="shell py-8 sm:py-10">
        <div className="grid gap-6">
          {workspaceCards.map((card, index) => {
            const isDark = index !== 1;

            return (
              <div
                key={card.eyebrow}
                className={[
                  isDark ? "v2-dark-band" : "v2-section-card",
                  "reveal-panel",
                  index === 1 ? "reveal-delay-1" : "",
                  index === 2 ? "reveal-delay-2" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div className="grid gap-8 xl:grid-cols-[0.96fr_1.04fr] xl:items-center">
                  <div>
                    <span className={isDark ? "v2-badge" : "section-label"}>
                      {card.eyebrow}
                    </span>
                    <h2
                      className={[
                        "mt-4 text-4xl font-semibold sm:text-5xl",
                        isDark ? "text-white" : "text-slate-950",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {card.title}
                    </h2>
                    <p
                      className={[
                        "mt-4 max-w-2xl text-sm leading-8",
                        isDark ? "text-slate-300" : "text-slate-600",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {card.description}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {[
                      { title: "Now", text: card.current },
                      { title: "Next", text: card.next },
                      { title: "Focus", text: card.highlights.join(" / ") },
                    ].map((panel, pointIndex) => (
                      <div
                        key={panel.title}
                        className={[
                          isDark ? "v2-mini-card" : "v2-feature-card",
                          "reveal-panel p-5",
                          pointIndex === 1 ? "reveal-delay-1" : "",
                          pointIndex === 2 ? "reveal-delay-2" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        >
                        <div
                          className={[
                            "eyebrow-number",
                            isDark ? "bg-white/12 text-white" : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          {`0${pointIndex + 1}`}
                        </div>
                        <p
                          className={[
                            "mt-4 text-xs font-semibold uppercase tracking-[0.18em]",
                            isDark ? "text-slate-300" : "text-slate-500",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          {panel.title}
                        </p>
                        <p
                          className={[
                            "mt-4 text-sm leading-7",
                            isDark ? "text-slate-200" : "text-slate-600",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          {panel.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="shell py-8 sm:py-10">
        <div className="grid gap-5 lg:grid-cols-3">
          {controlPanels.map((panel, index) => (
            <article
              key={panel.label}
              className={[
                "v2-control-card reveal-panel",
                index === 1 ? "reveal-delay-1" : "",
                index === 2 ? "reveal-delay-2" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="section-label">{panel.label}</span>
              <h3 className="mt-5 text-3xl font-semibold text-slate-950">{panel.title}</h3>
              <p className="mt-4 text-sm leading-8 text-slate-600">{panel.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="outputs" className="shell py-8 sm:py-10">
        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <div className="v2-section-card reveal-panel">
            <span className="section-label">Everything your team needs</span>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold text-slate-950 sm:text-5xl">
              One business brief becomes a complete campaign system
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-600">
              AdSpark does not stop at ad copy. It gives you the creative message, the
              audience angle, the channel mix, the budget split, and the seven-day rollout.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Campaign title",
                "Headline",
                "Ad copy",
                "Instagram caption",
                "Hashtag set",
                "Audience suggestion",
                "Recommended platforms",
                "Budget split",
                "7-day content plan",
              ].map((item, index) => (
                <div
                  key={item}
                  className={[
                    "v2-feature-card reveal-panel p-5",
                    index % 3 === 1 ? "reveal-delay-1" : "",
                    index % 3 === 2 ? "reveal-delay-2" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Output {index + 1}
                  </p>
                  <p className="mt-3 text-lg font-semibold text-slate-950">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="v2-dark-band reveal-panel reveal-delay-1">
            <span className="v2-badge">Sample campaign build</span>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              {featuredCampaign.result.campaignTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300">
              A preview of how one real brief gets turned into a launch-ready structure inside
              the product.
            </p>

            <div className="mt-8 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="v2-mini-card">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Headline</p>
                <p className="mt-3 text-2xl font-semibold text-white">
                  {featuredCampaign.result.headline}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {featuredCampaign.result.caption}
                </p>
              </div>

              <div className="space-y-4">
                <div className="v2-mini-card">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Channels</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {featuredCampaign.result.recommendedPlatforms.map((platform) => (
                      <span key={platform} className="v2-chip">
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="v2-mini-card">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Budget split</p>
                  <div className="mt-4 space-y-3">
                    {featuredCampaign.result.budgetSplit.map((item) => (
                      <div key={item.platform}>
                        <div className="flex items-center justify-between gap-4 text-sm">
                          <p className="font-medium text-white">{item.platform}</p>
                          <p className="text-slate-300">
                            {item.percentage}% · {formatCurrency(item.amount)}
                          </p>
                        </div>
                        <div className="mt-2 h-2 rounded-full bg-white/10">
                          <div
                            className="animated-gradient-bar h-2 rounded-full"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="automation" className="shell py-8 sm:py-10">
        <div className="v2-dark-band reveal-panel">
          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="v2-badge">Automation logic</span>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
                Optimization logic that can scale with every next campaign
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300">
                The long-term opportunity is not only generating campaigns faster. It is turning
                repeated strategic decisions into reusable rules across businesses, locations, and
                future client accounts.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Budget guardrails",
                  "Template reuse",
                  "Channel priority",
                  "Offer sequencing",
                  "Cadence tuning",
                ].map((item) => (
                  <span key={item} className="v2-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {automationRules.map((step, index) => (
                <div
                  key={step.step}
                  className={[
                    "v2-mini-card reveal-panel",
                    index === 1 ? "reveal-delay-1" : "",
                    index === 2 ? "reveal-delay-2" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-300">{step.step}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="shell py-8 sm:py-10">
        <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
          <div className="v2-section-card reveal-panel">
            <span className="section-label">Product proof</span>
            <h2 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">
              Clear outputs make the product easier to trust
            </h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              Instead of a chat transcript, the result appears like a tool founders can
              actually work with and present.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {resultStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={[
                    "v2-feature-card reveal-panel p-5",
                    index === 1 ? "reveal-delay-1" : "",
                    index === 2 ? "reveal-delay-2" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">{stat.value}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{stat.helper}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {mockCampaigns.map((campaign, index) => (
              <article
                key={campaign.id}
                className={[
                  "v2-feature-card reveal-panel",
                  index === 1 ? "reveal-delay-1" : "",
                  index === 2 ? "reveal-delay-2" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      {campaign.business.businessType}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-slate-950">
                      {campaign.business.businessName}
                    </h3>
                  </div>
                  <span className="studio-chip-light">{campaign.business.location}</span>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">{campaign.summary}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {campaign.result.recommendedPlatforms.map((platform) => (
                    <span key={platform} className="studio-chip-light">
                      {platform}
                    </span>
                  ))}
                </div>

                <div className="mt-6 rounded-[22px] border border-slate-200/80 bg-white/84 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Headline</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">
                    {campaign.result.headline}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-8 sm:py-10">
        <div className="v2-cta-band reveal-panel">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="v2-badge">Ready to try it</span>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
                Give AdSpark a brief and walk out with a real campaign plan
              </h2>
              <p className="mt-4 text-sm leading-8 text-slate-200">
                Use the V2 experience to keep evolving the product while your current demo
                stays protected in the root app.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/signup" className="v2-button-secondary">
                Create account
              </Link>
              <Link href="/generate" className="v2-button">
                Open generator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
