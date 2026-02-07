import { apiClient, adminClient } from "../api/client";

// API information endpoint (admin-protected)
export async function getApiInfo() {
  try {
    const res = await adminClient.get("/info");
    return res.data;
  } catch {
    throw new Error("Failed to get API information");
  }
}

// Analytics endpoint (admin-protected)
export async function getAnalytics() {
  try {
    const res = await adminClient.get("/analytics");
    return res.data;
  } catch {
    throw new Error("Failed to get analytics");
  }
}

// Health check endpoint (public)
export async function getHealthStatus() {
  try {
    const res = await apiClient.get("/health");
    return res.data;
  } catch {
    throw new Error("Failed to get health status");
  }
}

// Reload data endpoint (admin-protected)
export async function reloadData() {
  try {
    const res = await adminClient.post("/reload");
    return res.data;
  } catch {
    throw new Error("Failed to reload data");
  }
}
