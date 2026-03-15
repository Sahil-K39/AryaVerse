import Link from "next/link";

import { BrandLogo } from "@/components/BrandLogo";
import { SidebarUserPanel } from "@/components/SidebarUserPanel";
import { cn } from "@/lib/utils";

type SidebarSection = "dashboard" | "generate" | "campaign";

const sidebarContent: Record<
  SidebarSection,
  {
    eyebrow: string;
    title: string;
    description: string;
    stats: Array<{ label: string; value: string }>;
    snapshotTitle: string;
    snapshotBody: string;
  }
> = {
  dashboard: {
    eyebrow: "AdSpark",
    title: "Campaign archive for lean teams",
    description:
      "Review saved strategies, compare market angles, and keep your full campaign history organized in one premium workspace.",
    stats: [
      { label: "Mode", value: "History" },
      { label: "Storage", value: "Firestore" },
    ],
    snapshotTitle: "Workspace snapshot",
    snapshotBody:
      "The dashboard is built for recall, comparison, and campaign tracking after a strategy has already been generated.",
  },
  generate: {
    eyebrow: "AdSpark",
    title: "Campaign studio for fresh briefs",
    description:
      "Shape a new business brief, generate structured marketing assets, and move from idea to review without leaving the workspace.",
    stats: [
      { label: "Mode", value: "Studio" },
      { label: "Output", value: "9 assets" },
    ],
    snapshotTitle: "Creation focus",
    snapshotBody:
      "The generator is optimized for input, drafting, and review so the user always knows they are in active creation mode.",
  },
  campaign: {
    eyebrow: "AdSpark",
    title: "Campaign detail for final review",
    description:
      "Inspect one saved strategy in depth, revisit the messaging logic, and export the final campaign package when needed.",
    stats: [
      { label: "Mode", value: "Detail" },
      { label: "View", value: "Saved" },
    ],
    snapshotTitle: "Detail focus",
    snapshotBody:
      "This screen is designed for focused reading, refinement, and sharing once a campaign has already been saved.",
  },
};

const navItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    helper: "Saved campaigns and momentum",
  },
  {
    id: "generate",
    label: "Generate",
    href: "/generate",
    helper: "Create a fresh marketing brief",
  },
] as const;

export function Sidebar({ current }: { current: SidebarSection }) {
  const content = sidebarContent[current];

  return (
    <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit">
      <div className="surface-card-dark overflow-hidden p-6">
        <BrandLogo
          showTagline={false}
          imageClassName="w-[136px] rounded-[18px] ring-1 ring-white/10"
          className="mb-5"
        />
        <h2 className="mt-3 text-3xl font-semibold">{content.title}</h2>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          {content.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {content.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[22px] border border-white/12 bg-white/8 p-4"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                {stat.label}
              </p>
              <p className="mt-2 text-lg font-semibold text-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="surface-card p-3">
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              prefetch
              className={cn("sidebar-link", current === item.id && "sidebar-link-active")}
            >
              <span>
                <span className="block">{item.label}</span>
                <span
                  className={cn(
                    "mt-1 block text-xs",
                    current === item.id ? "text-slate-300" : "text-slate-400",
                  )}
                >
                  {item.helper}
                </span>
              </span>
              <span aria-hidden>→</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="feature-card p-5">
        <p className="text-sm font-semibold text-slate-900">{content.snapshotTitle}</p>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          {content.snapshotBody}
        </p>
      </div>

      <SidebarUserPanel />
    </aside>
  );
}
