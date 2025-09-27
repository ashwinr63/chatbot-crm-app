import { apiClient } from "../api/client";

// API information endpoint
export async function getApiInfo() {
  try {
    const res = await apiClient.get("/info");
    return res.data;
  } catch {
    throw new Error("Failed to get API information");
  }
}

// Analytics endpoint
export async function getAnalytics() {
  try {
    const res = await apiClient.get("/analytics");
    return res.data;
  } catch {
    throw new Error("Failed to get analytics");
  }
}

// Health check endpoint
export async function getHealthStatus() {
  try {
    const res = await apiClient.get("/health");
    return res.data;
  } catch {
    throw new Error("Failed to get health status");
  }
}

// Reload data endpoint
export async function reloadData() {
  try {
    const res = await apiClient.post("/reload");
    return res.data;
  } catch {
    throw new Error("Failed to reload data");
  }
}
