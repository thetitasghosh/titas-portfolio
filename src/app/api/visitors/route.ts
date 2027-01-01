import { NextResponse } from "next/server";
import bufferModule from "buffer";

export const dynamic = "force-dynamic";

let analyticsDataClient: any = null;

async function getAnalyticsClient() {
  if (analyticsDataClient) return analyticsDataClient;

  // Node 25+ removed buffer.SlowBuffer, which older deps (e.g. buffer-equal-constant-time) still read
  if (!(bufferModule as any).SlowBuffer) {
    (bufferModule as any).SlowBuffer = bufferModule.Buffer;
  }

  const { BetaAnalyticsDataClient } = await import("@google-analytics/data");
  analyticsDataClient = new BetaAnalyticsDataClient({
    credentials: {
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_email: process.env.GA_CLIENT_EMAIL,
      client_secret: process.env.GOOGLE_CLIENT_SECRET_ID,
      private_key: process.env.GA_PRIVATE_KEY?.replace(/\n/gm, "\n"),
    },
  });

  return analyticsDataClient;
}

export async function GET() {
  try {
    const propertyId = process.env.GOOGLE_ANALYTICS_PROPERTY_ID;
    const client = await getAnalyticsClient();

    // 👇 Running a simple report
    const [response] = await client.runRealtimeReport({
      property: `properties/${propertyId}`,
      // dimensions: [{ name: "minutesAgo" }],
      minuteRanges: [
        { name: "0-4 minutes ago", startMinutesAgo: 4, endMinutesAgo: 0 },
      ],
      metrics: [
        {
          name: "activeUsers", // It returns the active users
        },
      ],
    });

    // Extracting activeUsers data
    const activeUsers = response.rows?.[0]?.metricValues?.[0]?.value || "0";

    // Returning only activeUsers
    // return NextResponse.json({ response });
    return NextResponse.json(
      { activeUsers },
      {
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      },
    );
  } catch (error) {
    console.error("Error fetching real-time active users:", error);
    return NextResponse.json(
      { error: "Failed to fetch real-time active Users" },
      { status: 500 },
    );
  }
}
