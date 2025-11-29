import { baseURL } from "../baseURL.js";

export async function sendOtp(email) {
  try {
    const response = await fetch(`${baseURL}/api/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Email: email }),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "Failed to send OTP");

    return { success: true, data };
  } catch (error) {
    return { success: false, message: error.message };
  }
}
