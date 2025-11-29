import { baseURL } from "../baseURL.js";

export async function resetPassword(email, newPassword) {
  try {
    const response = await fetch(`${baseURL}/api/auth/reset-password`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Email: email, Password: newPassword }),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "Reset password failed");

    return { success: true, data };
  } catch (error) {
    return { success: false, message: error.message };
  }
}
