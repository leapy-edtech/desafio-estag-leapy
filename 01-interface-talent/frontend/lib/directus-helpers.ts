// Helper functions to fetch filter options from Directus
// Using Next.js API routes as BFF (Backend for Frontend) to avoid CORS issues

/**
 * Fetches all internship leaders for filter dropdown
 * Uses Next.js API route to avoid CORS issues
 */
export async function fetchLeaders() {
  try {
    const response = await fetch("/api/directus/leaders");
    
    if (!response.ok) {
      console.warn(`Failed to fetch leaders: ${response.status} ${response.statusText}`);
      return [];
    }

    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error("Error fetching leaders:", error);
    return [];
  }
}

/**
 * Fetches all target roles for filter dropdown
 * Uses Next.js API route to avoid CORS issues
 */
export async function fetchTargetRoles() {
  try {
    const response = await fetch("/api/directus/target-roles");
    
    if (!response.ok) {
      console.warn(`Failed to fetch target roles: ${response.status} ${response.statusText}`);
      return [];
    }

    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error("Error fetching target roles:", error);
    return [];
  }
}

/**
 * Fetches unique graduation courses for filter dropdown
 * Uses Next.js API route to avoid CORS issues
 */
export async function fetchGraduationCourses() {
  try {
    const response = await fetch("/api/directus/graduation-courses");
    
    if (!response.ok) {
      console.warn(`Failed to fetch graduation courses: ${response.status} ${response.statusText}`);
      return [];
    }

    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error("Error fetching graduation courses:", error);
    return [];
  }
}

/**
 * Fetches unique graduation institutions for filter dropdown
 * Uses Next.js API route to avoid CORS issues
 */
export async function fetchGraduationInstitutions() {
  try {
    const response = await fetch("/api/directus/graduation-institutions");
    
    if (!response.ok) {
      console.warn(`Failed to fetch graduation institutions: ${response.status} ${response.statusText}`);
      return [];
    }

    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error("Error fetching graduation institutions:", error);
    return [];
  }
}

