import { baseURL } from "../baseURL.js";

export async function verifyOtp(email, otpCode) {
  try {
    const response = await fetch(`${baseURL}/api/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Email: email, OTP: otpCode }),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "OTP verification failed");

    return { success: true, data };
  } catch (error) {
    return { success: false, message: error.message };
  }
}
