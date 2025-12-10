export function DayNameFromISOString(dateStr) {
  if (!dateStr || typeof dateStr !== "string") return "";

  // "2025-11-20T00:00:00.000Z" → "2025-11-20"
  const [rawDate] = dateStr.split("T");
  const [year, month, day] = rawDate.split("-");

  // JS date banane ka correct format (month -1)
  const date = new Date(year, month - 1, day);

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return dayNames[date.getDay()];
}
