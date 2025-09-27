// src/api/chatApi.ts
import { apiClient } from "./client";

export async function sendMessageToBackend(message: string, conversationId?: string | null): Promise<{ reply: string; conversationId?: string; suggestedActions?: string[] }> {
  try {
    const payload: any = { query: message };
    if (conversationId) {
      payload.conversation_id = conversationId;
    }
    const res = await apiClient.post("/chat", payload);
    return {
      reply: res.data.response,
      conversationId: res.data.conversation_id,
      suggestedActions: res.data.suggested_actions
    };
  } catch {
    throw new Error("Failed to get response from backend");
  }
}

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