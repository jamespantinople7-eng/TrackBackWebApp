import { baseURL } from "../baseURL.js";

export async function getMyLostItems() {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Not logged in");

    const response = await fetch(`${baseURL}/api/lost/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message);

    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}
