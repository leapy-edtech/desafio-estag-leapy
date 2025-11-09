// API route to fetch leaders by IDs (BFF pattern to avoid CORS issues)
import { NextRequest, NextResponse } from "next/server";

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";
const directusToken = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN || "";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const leaderIds = searchParams.get("ids");
    
    if (!leaderIds) {
      return NextResponse.json(
        { error: "Leader IDs are required", data: [] },
        { status: 400 }
      );
    }

    // Parse comma-separated IDs
    const idsArray = leaderIds.split(",").filter(Boolean).map(id => parseInt(id, 10)).filter(id => !isNaN(id));
    
    if (idsArray.length === 0) {
      return NextResponse.json({ data: [] });
    }

    // Build filter for multiple leader IDs using Directus filter syntax
    const params = new URLSearchParams();
    params.append("fields", "id,position,department,user_id.id,user_id.first_name,user_id.last_name,user_id.email");
    params.append("limit", "-1");
    
    // Directus filter syntax: filter[id][_in][]=id1&filter[id][_in][]=id2
    idsArray.forEach((id) => {
      params.append("filter[id][_in][]", id.toString());
    });
    
    const url = `${directusUrl}/items/internship_leaders?${params.toString()}`;
    
    const response = await fetch(url, {
      headers: directusToken
        ? {
            Authorization: `Bearer ${directusToken}`,
          }
        : {},
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => response.statusText);
      return NextResponse.json(
        { error: `Failed to fetch leaders: ${response.status} ${errorText}`, data: [] },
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

