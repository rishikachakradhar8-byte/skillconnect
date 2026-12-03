// Small helpers shared by the pages.
const TONES = ["blue", "coral", "mint", "sun", "violet"];
const FIXED = { backend: "blue", frontend: "coral", database: "mint", devops: "violet" };

/** Each category gets its own colour; unknown categories get a stable colour from their name. */
export function tone(category = "") {
  const key = category.trim().toLowerCase();
  if (FIXED[key]) return FIXED[key];
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) % TONES.length;
  return TONES[h];
}

export const initials = (title = "") =>
  title.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

export const rupees = (n) =>
  n === null || n === undefined || n === "" ? "" : Number(n) === 0 ? "Free" : "₹" + Number(n).toLocaleString("en-IN");

export const niceDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
