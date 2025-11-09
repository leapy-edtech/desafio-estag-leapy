// API route to fetch graduation courses (BFF pattern to avoid CORS issues)
import { NextResponse } from "next/server";

const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";
const directusToken = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN || "";

export async function GET() {
  try {
    const response = await fetch(
      `${directusUrl}/items/talents?fields=graduation_course&limit=-1`,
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
        { error: `Failed to fetch graduation courses: ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const courses = new Set<string>();
    
    (data.data || []).forEach((talent: { graduation_course: string | null }) => {
      if (talent.graduation_course) {
        courses.add(talent.graduation_course);
      }
    });

    return NextResponse.json({ data: Array.from(courses).sort() });
  } catch (error) {
    console.error("Error fetching graduation courses:", error);
    return NextResponse.json(
      { error: "Failed to fetch graduation courses", data: [] },
      { status: 500 }
    );
  }
}

