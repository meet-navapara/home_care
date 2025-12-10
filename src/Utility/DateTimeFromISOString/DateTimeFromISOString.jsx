export function DateTimeFromISOString(isoString) {
  if (!isoString || typeof isoString !== "string") return "";

  const [rawDate, timePart] = isoString?.split("T"); // e.g., ["2025-08-04", "10:30:55.413Z"]
  if (!rawDate || !timePart) return "";

  // Format date: YYYY-MM-DD => MM/DD/YYYY
  const [year, month, day] = rawDate?.split("-");
  const formattedDate = `${month}/${day}/${year}`;

  // Format time: "10:30:55.413Z" => "10:30 AM/PM"
  const [hourStr, minuteStr] = timePart?.split(":");
  let hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  if (hour > 12) hour -= 12;
  if (hour === 0) hour = 12;
  const formattedTime = `${hour
    .toString()
    .padStart(2, "0")}:${minuteStr} ${ampm}`;

  return `${formattedDate} ${formattedTime}`; // MM/DD/YYYY HH:MM AM/PM
}
