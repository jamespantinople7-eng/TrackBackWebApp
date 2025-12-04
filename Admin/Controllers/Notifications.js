import { baseURL } from "./baseURL.js";

// GET /api/notifications/admin  – all notifications for admin
export async function getAdminNotifications() {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Not authenticated (no token).");
  }

  const res = await fetch(`${baseURL}/api/notifications/admin`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to load notifications");
  }

  // your success() helper usually returns: { success: true, data: [...] }
  return data.data || data;
}

// PATCH /api/notifications/:id/read-admin – mark notification as read by admin
export async function markNotificationReadAdmin(notificationId) {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Not authenticated (no token).");
  }

  const res = await fetch(
    `${baseURL}/api/notifications/${notificationId}/read-admin`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to mark notification as read");
  }

  return data;
}
