// API route to fetch talents (BFF pattern to avoid CORS issues)
import { NextRequest, NextResponse } from "next/server";

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";
const directusToken = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN || "";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // Build Directus query from search params
    const directusParams = new URLSearchParams();
    
    // Copy all params to Directus, preserving array parameters
    searchParams.forEach((value, key) => {
      // Handle array parameters (fields[])
      if (key.endsWith("[]")) {
        directusParams.append(key, value);
      } else {
        // For regular parameters, check if it already exists
        if (directusParams.has(key)) {
          // If it exists, append as array
          const existing = directusParams.get(key);
          directusParams.delete(key);
          directusParams.append(key, existing!);
          directusParams.append(key, value);
        } else {
          directusParams.append(key, value);
        }
      }
    });

    const response = await fetch(
      `${directusUrl}/items/talents?${directusParams.toString()}`,
      {
      headers: directusToken
        ? {
            Authorization: `Bearer ${directusToken}`,
          }
        : {},
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => response.statusText);
      return NextResponse.json(
        { error: `Failed to fetch talents: ${response.status} ${errorText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching talents:", error);
    
    // Network error or CORS issue
    if (error instanceof TypeError && error.message.includes("fetch")) {
      return NextResponse.json(
        {
          error: "Erro de conexão. Verifique se o Directus está rodando.",
          data: [],
          meta: { total_count: 0, filter_count: 0 },
        },
        { status: 503 }
      );
    }
    
    return NextResponse.json(
      {
        error: "Erro ao buscar talentos",
        data: [],
        meta: { total_count: 0, filter_count: 0 },
      },
      { status: 500 }
    );
  }
}

