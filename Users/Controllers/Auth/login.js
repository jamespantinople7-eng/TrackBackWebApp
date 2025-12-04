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

    const { token, user } = data.data;

    // Save JWT token
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return { success: true, token, user };
  } catch (err) {
    return { success: false, message: err.message };
  }
}
