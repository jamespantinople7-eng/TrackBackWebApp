// Controllers/Lost And Found Functions/FoundItems.js (admin helper)
import { baseURL } from "../baseURL.js";

export async function getAllFoundItemsAdmin() {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Not authenticated");

    const res = await fetch(`${baseURL}/api/found/admin/all`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to load items");
    }

    // success(res, items) -> { success: true, data: items, ... }
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function approveFoundItem(itemId) {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("You must be logged in as admin.");

    const res = await fetch(`${baseURL}/api/found/${itemId}/approve`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      console.error("Approve error payload:", data);
      throw new Error(data.message || "Failed to approve item.");
    }

    return { success: true, data };
  } catch (err) {
    console.error("approveFoundItem error:", err);
    return { success: false, message: err.message };
  }
}

export async function rejectFoundItem(itemId) {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("You must be logged in as admin.");

    const res = await fetch(`${baseURL}/api/found/${itemId}/reject`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      console.error("Reject error payload:", data);
      throw new Error(data.message || "Failed to reject item.");
    }

    return { success: true, data };
  } catch (err) {
    console.error("rejectFoundItem error:", err);
    return { success: false, message: err.message };
  }
}
