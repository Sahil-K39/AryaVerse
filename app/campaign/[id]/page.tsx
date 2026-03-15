import Link from "next/link";
import { notFound } from "next/navigation";

import { CampaignActionBar } from "@/components/campaign-action-bar";
import { CampaignResult } from "@/components/campaign-result";
import { ProtectedWorkspacePrefetch } from "@/components/ProtectedWorkspacePrefetch";
import { Sidebar } from "@/components/dashboard-sidebar";
import { PageShellMotion } from "@/components/page-shell-motion";
import { requireSessionUser } from "@/lib/auth";
import { getCampaignByIdForUser } from "@/lib/firestore";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireSessionUser();
  const { id } = await params;
  const campaign = await getCampaignByIdForUser(user.uid, id);

  if (!campaign) {
    notFound();
  }

  return (
    <main className="shell py-8 sm:py-10">
      <ProtectedWorkspacePrefetch latestCampaignId={campaign.id} />
      <PageShellMotion className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <Sidebar current="campaign" />

        <div className="space-y-6">
          <section className="surface-card-dark overflow-hidden p-6 sm:p-8">
            <Link href="/dashboard" className="pill-dark">
              Back to dashboard
            </Link>

            <div className="mt-6 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <span className="pill-dark">Campaign detail</span>
                <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
                  {campaign.result.campaignTitle}
                </h1>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
                  {campaign.summary}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[24px] border border-white/12 bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Status</p>
                  <p className="mt-2 text-xl font-semibold text-white">{campaign.status}</p>
                </div>
                <div className="rounded-[24px] border border-white/12 bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Created</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {formatDate(campaign.createdAt)}
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/12 bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Budget</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {formatCurrency(campaign.business.budget)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[0.76fr_1.24fr]">
            <div className="surface-card p-6">
              <span className="section-label">Business brief</span>
              <div className="mt-6 space-y-4">
                {[
                  ["Business", campaign.business.businessName],
                  ["Business type", campaign.business.businessType],
                  ["Goal", campaign.business.goal],
                  ["Audience", campaign.business.targetAudience],
                  ["Location", campaign.business.location],
                ].map(([label, value], index) => (
                  <div key={label} className="feature-card p-4">
                    <div className="relative">
                      <div className="eyebrow-number">{`0${index + 1}`}</div>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {label}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <CampaignResult
              campaign={campaign.result}
              business={campaign.business}
              actions={
                <CampaignActionBar
                  campaign={campaign.result}
                  business={campaign.business}
                />
              }
            />
          </section>
        </div>
      </PageShellMotion>
    </main>
  );
}
