import { NextResponse } from "next/server";

export function GET() {
  const teamId = process.env.APPLE_TEAM_ID?.trim() || "TEAMID";
  const bundleId = process.env.IOS_BUNDLE_ID?.trim() || "com.vitaloop.app";
  const appID = `${teamId}.${bundleId}`;

  return NextResponse.json(
    {
      applinks: {
        apps: [],
        details: [
          {
            appIDs: [appID],
            components: [
              { "/": "/s/*", comment: "Live Pilloo shareable stack cards" },
              { "/": "/nfc/*", comment: "Pilloo NFC pill organizer stickers" },
            ],
          },
        ],
      },
      webcredentials: {
        apps: [appID],
      },
    },
    {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
}
