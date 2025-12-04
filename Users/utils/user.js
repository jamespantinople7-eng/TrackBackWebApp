export const name = `${JSON.parse(localStorage.getItem("user")).FirstName} ${JSON.parse(localStorage.getItem("user")).LastName}`
export const email = JSON.parse(localStorage.getItem("user")).Email
export const bday = JSON.parse(localStorage.getItem("user")).BirthDate
export const profilePath = JSON.parse(localStorage.getItem("user")).ProfilePath

// Helper to format birthday
export function formatBday(isoString) {
  if (!isoString) return null;
  const d = new Date(isoString);
  if (isNaN(d)) return null;

  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}