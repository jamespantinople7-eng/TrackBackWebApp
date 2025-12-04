// utils/session.js

// 🔧 Adjust these paths to match your project structure
const LOGIN_PAGE = "../trackback_A/LandingPage.html";              // login / landing page
const USER_DASHBOARD = "../trackback_A/Dashboard.html";       // user dashboard
const ADMIN_DASHBOARD = "../../Admin/AdminDashboard.html"; // admin dashboard

// ---- basic getters ----
export function getToken() {
  return localStorage.getItem("token");
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to parse stored user:", err);
    return null;
  }
}

export function isAuthenticated() {
  return !!(getToken() && getStoredUser());
}

export function isAdmin() {
  const user = getStoredUser();
  return !!user && user.Role === "Admin";
}

// ---- guards for pages ----

/**
 * Guard for normal USER dashboard pages.
 * - If not logged in → redirect to LOGIN_PAGE
 * - If logged in but Role === "Admin" → redirect to ADMIN_DASHBOARD
 * - Otherwise do nothing (user stays on page)
 */
export function requireUserSession(options = {}) {
  const {
    loginPage = LOGIN_PAGE,
    adminDashboard = ADMIN_DASHBOARD,
  } = options;

  const token = getToken();
  const user = getStoredUser();

  if (!token || !user) {
    window.location.href = loginPage;
    return;
  }

  if (user.Role === "Admin") {
    // Admin trying to open user dashboard → send to admin dashboard instead
    window.location.href = adminDashboard;
    return;
  }

  // valid normal user, allow page
}

/**
 * Guard for ADMIN dashboard pages.
 * - If not logged in → redirect to LOGIN_PAGE
 * - If Role !== "Admin" → redirect to USER_DASHBOARD
 */
export function requireAdminSession(options = {}) {
  const {
    loginPage = LOGIN_PAGE,
    userDashboard = USER_DASHBOARD,
  } = options;

  const token = getToken();
  const user = getStoredUser();

  if (!token || !user) {
    window.location.href = loginPage;
    return;
  }

  if (user.Role !== "Admin") {
    // Non-admin trying to open admin pages → push back to user dashboard
    window.location.href = userDashboard;
    return;
  }

  // valid admin, allow page
}

// ---- logout helper ----

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
