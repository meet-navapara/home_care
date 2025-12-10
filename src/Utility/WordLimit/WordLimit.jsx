import React from "react";

export function isWithinWordLimit(text, limit) {
  if (!text) return true;
  const words = text.trim().split(/\s+/);
  return words.length <= limit;
}

export function truncateToWordLimit(text, limit) {
  if (!text) return "";
  const words = text.trim().split(/\s+/);
  return words.slice(0, limit).join(" ");
}

export default function WordLimit() {
  return <div />;
}
