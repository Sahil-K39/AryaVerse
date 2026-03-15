import { NextResponse } from "next/server";

import { getRequestUser } from "@/lib/auth";
import { saveCampaignForUser } from "@/lib/firestore";
import {
  saveCampaignRequestSchema,
  type SaveCampaignResponse,
} from "@/types/campaign";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = await getRequestUser(request);

  if (!user) {
    return NextResponse.json(
      {
        message: "Unauthorized.",
      },
      { status: 401 },
    );
  }

  const payload = (await request.json().catch(() => null)) as unknown;
  const parsedPayload = saveCampaignRequestSchema.safeParse(payload);

  if (!parsedPayload.success) {
    return NextResponse.json(
      {
        message: "Invalid campaign payload.",
        errors: parsedPayload.error.flatten(),
      },
      { status: 400 },
    );
  }

  const campaign = await saveCampaignForUser(
    user.uid,
    parsedPayload.data.business,
    parsedPayload.data.result,
  );
  const response: SaveCampaignResponse = {
    campaign,
    message: "Campaign saved successfully.",
  };

  return NextResponse.json(response);
}
