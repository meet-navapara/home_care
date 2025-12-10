import React, { useCallback, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../Redux/Slices/AuthSlice";
import { jwtDecode } from "jwt-decode";

export default function Logout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const LogoutBtn = async () => {
    dispatch(logout());
    // Redirect to login page
    await navigate("/login");
    // Local Storage & Session Storage clear karein
    localStorage.removeItem("authToken");

    // Check if "Remember Me" was enabled
    const rememberMe = localStorage.getItem("rememberMe") === "true";

    // Remove saved email if "Remember Me" was NOT enabled
    if (!rememberMe) {
      localStorage.removeItem("rememberedEmail");
      localStorage.removeItem("rememberMe");
    }
  };

  const ProfileBtn = useCallback(() => {
    if (authToken) navigate("/profile");
  }, [navigate]);
  const jwtToken =
    localStorage.getItem("authToken") &&
    jwtDecode(JSON.parse(localStorage.getItem("authToken"))?.access_token); 
  const authToken = JSON.parse(localStorage.getItem("authToken")); 

  useEffect(() => {
    if (jwtToken?.role != authToken?.role) {
      LogoutBtn();
    }
  }, [location.pathname]);

  return (
    <ul className="nav nav-sm flex-column">
      <button onClick={() => ProfileBtn()} className="dropdown-item">
        <i className="mdi mdi-account text-muted fs-16 align-middle me-1" />
        <span className="align-middle" data-key="t-logout">
          Profile
        </span>
      </button>
      <button onClick={() => LogoutBtn()} className="dropdown-item">
        <i className="mdi mdi-logout text-muted fs-16 align-middle me-1" />{" "}
        <span className="align-middle" data-key="t-logout">
          Logout
        </span>
      </button>
    </ul>
  );
}
