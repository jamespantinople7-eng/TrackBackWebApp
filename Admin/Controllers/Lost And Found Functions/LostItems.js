import { baseURL } from "../baseURL.js";

export async function getAllLostItemsAdmin() {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Admin not logged in");

  const response = await fetch(`${baseURL}/api/lost/admin/all`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  return data;
}
