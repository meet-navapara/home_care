// utils/stringUtils.js
export const UCWords = (str = "") =>
  str?.toLowerCase()?.replace(/\b\w/g, (char) => char?.toUpperCase());
