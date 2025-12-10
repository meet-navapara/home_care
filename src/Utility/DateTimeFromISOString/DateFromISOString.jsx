export function DateFromISOString(dateStr) {
  if (!dateStr || typeof dateStr !== "string") return "";

  const [rawDate] = dateStr?.split("T"); // e.g., "1970-01-01"
  const [year, month, day] = rawDate?.split("-");

  return `${month}/${day}/${year}`; // "MM/DD/YYYY"
}
