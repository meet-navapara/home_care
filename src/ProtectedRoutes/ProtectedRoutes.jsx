import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ allowedRoles }) {
  // Fetch token from sessionStorage first, if not found then from localStorage
  let authData = JSON.parse(localStorage.getItem("authToken"));
  const getModule = useSelector((state) => state?.auth?.user_permission?.[0]); 

  let authToken = authData?.access_token;
  let role = authData?.role;
  // Redirect to login if no token found
  if (!authToken) {
    return <Navigate to="/login" replace />;
  }

  // Ensure `allowedRoles` is an array before checking
  const roleAllowed = Array.isArray(allowedRoles)
    ? allowedRoles.includes(role)
    : allowedRoles === role;

  if (!roleAllowed && (role == "Agency" || role == "User")) {
    if (getModule?.Slug) {
      const parentSlug = getModule.Slug;
      const childSlug = getModule?.children?.[0]?.Slug;

      return (
        <Navigate
          to={
            childSlug
              ? `/admin/${parentSlug}/${childSlug}`
              : `/admin/${parentSlug}`
          }
          replace
        />
      );
    }
  } else if (!roleAllowed && role == "guest_timesheet_user") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />; // Render the protected content
}
