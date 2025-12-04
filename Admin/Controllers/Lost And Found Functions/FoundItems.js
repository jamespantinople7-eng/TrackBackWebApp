import { baseURL } from "../baseURL.js";

/**
 * itemData shape:
 * {
 *   file,                // File from <input type="file">
 *   CategoryID,
 *   Description,
 *   LocationFound,
 *   ContactInfo,
 *   DateFound,
 *   ClaimLocation
 * }
 */
export async function reportFoundItem(itemData) {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("You must be logged in to report a found item.");
    }

    const {
      file,
      CategoryID,
      Description,
      LocationFound,
      ContactInfo,
      DateFound,
      ClaimLocation,
    } = itemData;

    const formData = new FormData();

    // image file → field name must match multer: upload.single("photo")
    if (file) {
      formData.append("photo", file);
    }

    // text fields (names must match what backend expects: req.body.CategoryID, etc.)
    if (CategoryID !== undefined && CategoryID !== null) {
      formData.append("CategoryID", CategoryID);
    }
    if (Description !== undefined && Description !== null) {
      formData.append("Description", Description);
    }
    if (LocationFound !== undefined && LocationFound !== null) {
      formData.append("LocationFound", LocationFound);
    }
    if (ContactInfo !== undefined && ContactInfo !== null) {
      formData.append("ContactInfo", ContactInfo);
    }
    if (DateFound !== undefined && DateFound !== null) {
      formData.append("DateFound", DateFound);
    }
    if (ClaimLocation !== undefined && ClaimLocation !== null) {
      formData.append("ClaimLocation", ClaimLocation);
    }

    // Optional: log to debug what we're actually sending
    // for (const [k, v] of formData.entries()) console.log(k, v);

    const response = await fetch(`${baseURL}/api/found`, {
      method: "POST",
      headers: {
        // DO NOT set Content-Type; browser sets the multipart boundary
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to report found item");
    }

    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

// GET /api/found/me – unchanged
export async function getMyFoundItems() {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("You must be logged in.");
    }

    const response = await fetch(`${baseURL}/api/found/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load items");
    }

    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function getAllFoundItems() {
  try {
    const token = localStorage.getItem("token");
    // if your GET /api/found is public, you can skip this part & headers
    if (!token) {
      throw new Error("You must be logged in.");
    }

    const response = await fetch(`${baseURL}/api/found`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load items");
    }

    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}
