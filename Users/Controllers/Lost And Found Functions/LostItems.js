import { baseURL } from "../baseURL.js";

export async function reportLostItem(itemData) {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("You must be logged in to report.");

    const {
      file,
      CategoryID,
      Description,
      LocationLost,
      ContactInfo,
      DateLost
    } = itemData;

    const formData = new FormData();

    if (file) formData.append("photo", file);
    formData.append("CategoryID", CategoryID);
    formData.append("Description", Description);
    formData.append("LocationLost", LocationLost);
    formData.append("DateLost", DateLost);
    if (ContactInfo) formData.append("ContactInfo", ContactInfo);

    const response = await fetch(`${baseURL}/api/lost`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message);

    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}
