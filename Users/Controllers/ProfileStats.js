// Controllers/ProfileStats.js
import { baseURL } from "./baseURL.js"; // adjust path if needed

export async function getProfileStats() {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Not authenticated");

    const res = await fetch(`${baseURL}/api/profile/me/stats`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to load stats");
    }

    // success(res, stats) -> { success:true, data:{itemsFound,...} }
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}
