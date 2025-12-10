export const getInitials = (firstName, lastName) => {
  const f = firstName?.charAt(0)?.toUpperCase() || "";
  const l = lastName?.charAt(0)?.toUpperCase() || "";
  return f + l;
};

export const getBackgroundColor = (name) => {
  const colors = [
    "#FFB6C1",
    "#ADD8E6",
    "#90EE90",
    "#FFD700",
    "#FFA07A",
    "#D8BFD8",
    "#F0E68C",
    "#E0FFFF",
    "#FFDEAD",
  ];
  if (!name) return "#ccc";
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};
