// API route to fetch leaders (BFF pattern to avoid CORS issues)
import { NextResponse } from "next/server";

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";
const directusToken = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN || "";

export async function GET() {
  try {
    const response = await fetch(
      `${directusUrl}/items/internship_leaders?fields=id,position,department,user_id.first_name,user_id.last_name&limit=-1`,
      {
        headers: directusToken
          ? {
              Authorization: `Bearer ${directusToken}`,
            }
          : {},
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch leaders: ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({ data: data.data || [] });
  } catch (error) {
    console.error("Error fetching leaders:", error);
    return NextResponse.json(
      { error: "Failed to fetch leaders", data: [] },
      { status: 500 }
    );
  }
}

