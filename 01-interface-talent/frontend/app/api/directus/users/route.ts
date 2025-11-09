// API route to fetch users by IDs (BFF pattern to avoid CORS issues)
import { NextRequest, NextResponse } from "next/server";

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";
const directusToken = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN || "";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userIds = searchParams.get("ids");
    
    if (!userIds) {
      return NextResponse.json(
        { error: "User IDs are required", data: [] },
        { status: 400 }
      );
    }

    // Parse comma-separated IDs
    const idsArray = userIds.split(",").filter(Boolean);
    
    if (idsArray.length === 0) {
      return NextResponse.json({ data: [] });
    }

    // Build filter for multiple user IDs using Directus filter syntax
    // Directus uses filter[id][_in] for multiple IDs
    const params = new URLSearchParams();
    params.append("fields", "id,email,first_name,last_name");
    params.append("limit", "-1");
    
    // Directus filter syntax: filter[id][_in]=id1,id2,id3
    // Or: filter[id][_in][]=id1&filter[id][_in][]=id2
    // We'll use the array format for better compatibility
    idsArray.forEach((id) => {
      params.append("filter[id][_in][]", id);
    });
    
    // Use /items/directus_users instead of /users (Directus collection endpoint)
    const url = `${directusUrl}/items/directus_users?${params.toString()}`;
    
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
        { error: `Failed to fetch users: ${response.status} ${errorText}`, data: [] },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({ data: data.data || [] });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { error: "Failed to fetch users", data: [] },
      { status: 500 }
    );
  }
}

