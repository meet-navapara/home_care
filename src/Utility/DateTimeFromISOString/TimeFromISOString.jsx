export function TimeFromISOString(timeStr, format) {
  if (!timeStr || typeof timeStr !== "string") return "";
  const [, timePart] = timeStr?.split("T"); // "10:30:55.413Z"
  const [hourStr, minuteStr] = timePart?.split(":");

  let hour = parseInt(hourStr, 10);
  const minute = minuteStr;

  // ✅ Agar format = "24h" hai to 24 hour format return karo
  if (format === "24h") {
    return `${hour.toString().padStart(2, "0")}:${minute}`;
  }

  // ✅ Default: 12 hour format with AM/PM
  const ampm = hour >= 12 ? "PM" : "AM";
  if (hour > 12) hour -= 12;
  if (hour === 0) hour = 12;

  return `${hour.toString().padStart(2, "0")}:${minute} ${ampm}`;
}

