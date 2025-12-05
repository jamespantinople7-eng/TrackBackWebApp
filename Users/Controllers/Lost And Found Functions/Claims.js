// Controllers/Lost And Found Functions/Claims.js
import { baseURL } from "../baseURL.js";

/**
 * Create a claim for a found item
 * Backend route: POST /api/claims/:itemID
 */
export async function createClaim(itemId, note = "") {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("You must be logged in to send a claim request.");
    }

    const res = await fetch(`${baseURL}/api/claims/${encodeURIComponent(itemId)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        Note: note, // controller can read req.body.Note
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || "Failed to create claim.");
    }

    return { success: true, data };
  } catch (err) {
    console.error("createClaim error:", err);
    return { success: false, message: err.message };
  }
}

/**
 * (For admin dashboard)
 * Approve claim
 * Backend route: PUT /api/claims/approve/:claimID
 */
export async function approveClaim(claimId) {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("You must be logged in as admin.");
    }

    const res = await fetch(`${baseURL}/api/claims/approve/${encodeURIComponent(claimId)}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || "Failed to approve claim.");
    }

    return { success: true, data };
  } catch (err) {
    console.error("approveClaim error:", err);
    return { success: false, message: err.message };
  }
}
