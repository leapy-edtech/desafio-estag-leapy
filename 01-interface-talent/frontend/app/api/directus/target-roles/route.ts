// API route to fetch target roles (BFF pattern to avoid CORS issues)
import { NextResponse } from "next/server";

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";
const directusToken = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN || "";

export async function GET() {
  try {
    const response = await fetch(
      `${directusUrl}/items/target_roles?fields=id,name&limit=-1`,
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
        { error: `Failed to fetch target roles: ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({ data: data.data || [] });
  } catch (error) {
    console.error("Error fetching target roles:", error);
    return NextResponse.json(
      { error: "Failed to fetch target roles", data: [] },
      { status: 500 }
    );
  }
}

