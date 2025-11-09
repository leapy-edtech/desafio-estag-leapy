// web/pages/api/talents.ts
import type { NextApiRequest, NextApiResponse } from "next";

const DIRECTUS_BASE = process.env.NEXT_PUBLIC_DIRECTUS_API;

if (!DIRECTUS_BASE) {
  console.warn("NEXT_PUBLIC_DIRECTUS_API is not set. /api/talents will fail.");
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Allow only GET for now (read-only proxy)
    if (req.method !== "GET") {
      res.setHeader("Allow", "GET");
      return res.status(405).json({ error: "Method not allowed" });
    }

    if (!DIRECTUS_BASE) {
      return res.status(500).json({ error: "Directus base URL not configured" });
    }

    // Build target URL with same query string
    const incomingQuery = req.url?.split("?")[1] ?? "";
    const targetUrl = `${DIRECTUS_BASE.replace(/\/$/, "")}/items/talents${incomingQuery ? `?${incomingQuery}` : ""}`;

    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.debug("[/api/talents] proxy target:", { incomingQuery, targetUrl });
    }

    // Forward request to Directus
    const directusRes = await fetch(targetUrl, {
      method: "GET",
      headers: {

        accept: "application/json",
      },
    });

    const contentType = directusRes.headers.get("content-type") || "application/json";
    const body = await directusRes.text();

    // In development, try to parse and log a brief shape summary to help debugging
    if (process.env.NODE_ENV !== "production") {
      try {
        // eslint-disable-next-line no-console
        if (contentType.includes("application/json")) {
          const parsed: any = JSON.parse(body);
          const items = parsed?.data ?? parsed;
          const count = Array.isArray(items) ? items.length : items ? 1 : 0;
          const sample = Array.isArray(items) ? items[0] : items;
          // eslint-disable-next-line no-console
          console.debug("[/api/talents] directus response summary:", { status: directusRes.status, contentType, count });
          if (sample && typeof sample === "object") {
            // eslint-disable-next-line no-console
            console.debug("[/api/talents] sample keys:", Object.keys(sample));
            // eslint-disable-next-line no-console
            console.debug("[/api/talents] sample.user_id type:", typeof sample.user_id, sample.user_id && (sample.user_id.id ?? sample.user_id));
            // eslint-disable-next-line no-console
            console.debug("[/api/talents] sample.top-level full_name:", sample.full_name);
          }
        } else {
          // eslint-disable-next-line no-console
          console.debug("[/api/talents] directus non-json response, content-type:", contentType);
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.debug("[/api/talents] failed to parse directus body for debug:", e);
      }
    }

    // Pass through status and content-type
    res.status(directusRes.status);
    res.setHeader("Content-Type", contentType);

    // Return raw body (JSON string)
    return res.send(body);
  } catch (error: any) {
    console.error("Error in /api/talents proxy:", error);
    return res.status(500).json({ error: error?.message ?? "Unknown error" });
  }
}
