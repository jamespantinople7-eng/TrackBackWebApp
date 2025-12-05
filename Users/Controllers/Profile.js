// Controllers/Profile.js
import { baseURL } from "./baseURL.js"; // adjust path if needed

export async function getMyProfile() {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Not authenticated");

    const res = await fetch(`${baseURL}/api/profile/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to load profile");
    }

    // success(res, profile) => { success:true, data: profile, ... }
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function updateMyProfile({
  FirstName,
  LastName,
  Email,
  BirthDate,
  profileFile, // File from <input type="file">
}) {
  try {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Not authenticated");

    const formData = new FormData();
    if (FirstName !== undefined) formData.append("FirstName", FirstName);
    if (LastName !== undefined) formData.append("LastName", LastName);
    if (Email !== undefined) formData.append("Email", Email);
    if (BirthDate !== undefined) formData.append("BirthDate", BirthDate); // "YYYY-MM-DD"

    if (profileFile) {
      // MUST match upload.single("profilePic")
      formData.append("profilePic", profileFile);
    }

    const res = await fetch(`${baseURL}/api/profile/me`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        // do NOT set Content-Type for multipart, browser will handle
      },
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to update profile");
    }

    // data.data = updated user
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }

  
}

