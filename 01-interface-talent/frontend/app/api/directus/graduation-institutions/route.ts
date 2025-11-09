// API route to fetch graduation institutions (BFF pattern to avoid CORS issues)
import { NextResponse } from "next/server";

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";
const directusToken = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN || "";

export async function GET() {
  try {
    const response = await fetch(
      `${directusUrl}/items/talents?fields=graduation_institution&limit=-1`,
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
        { error: `Failed to fetch graduation institutions: ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const institutions = new Set<string>();
    
    (data.data || []).forEach((talent: { graduation_institution: string | null }) => {
      if (talent.graduation_institution) {
        institutions.add(talent.graduation_institution);
      }
    });

    return NextResponse.json({ data: Array.from(institutions).sort() });
  } catch (error) {
    console.error("Error fetching graduation institutions:", error);
    return NextResponse.json(
      { error: "Failed to fetch graduation institutions", data: [] },
      { status: 500 }
    );
  }
}

