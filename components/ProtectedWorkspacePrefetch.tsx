"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function ProtectedWorkspacePrefetch({
  latestCampaignId,
}: {
  latestCampaignId?: string;
}) {
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/dashboard");
    router.prefetch("/generate");

    if (latestCampaignId) {
      router.prefetch(`/campaign/${latestCampaignId}`);
    }
  }, [latestCampaignId, router]);

  return null;
}
