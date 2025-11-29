import { baseURL } from "../baseURL.js";

export async function loginUser(credentials) {
  try {
    const response = await fetch(`${baseURL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    // Save JWT token
    localStorage.setItem("token", data.data.token);

    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}
