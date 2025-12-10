import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function UseTitle({ formattedTitle }) {
  const location = useLocation(); // Get the current route path
  useEffect(() => {
    // Set the document title
    document.title = formattedTitle
      ? `${formattedTitle} | Home Care Tool Box`
      : "Dashboard | Home Care Tool Box";
  }, [location.pathname]);
}
