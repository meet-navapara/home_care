import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { setSessionExpired } from "./Redux/Slices/SessionSlice";
import { jwtDecode } from "jwt-decode";

function AppWrapper({ children }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isSessionExpired = useSelector(
    (state) => state.session.isSessionExpired
  );
  const tokenData = JSON.parse(localStorage.getItem("authToken"));
  const role = tokenData?.role;
  const decodeRole = tokenData && jwtDecode(tokenData?.access_token)?.role;
  const uniqueCode = localStorage.getItem("uniqueCode");

  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    let timer;
    if (isSessionExpired) {
      setCountdown(5);

      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(timer);
            localStorage.clear();
            dispatch(setSessionExpired(false));
            if (
              role == "guest_timesheet_user" &&
              decodeRole == "guest_timesheet_user"
            ) {
              navigate(`/guest-login/${uniqueCode}`);
            } else {
              navigate("/login", {
                state: {
                  from: location,
                }, // 👈 store where they came from
              });
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isSessionExpired, dispatch, navigate]);

  return (
    <>
      {isSessionExpired && (
        <div className="modal-overlay-session-expired">
          <div className="modal-content-session-expired">
            <h2>⚠️ Session Expired</h2>
            <p>Your session has expired due to inactivity.</p>
            <p>
              You will be logged out in <strong>{countdown}</strong> second
              {countdown > 1 ? "s" : ""}.
            </p>
            <button className="logout-button">Logging out...</button>
          </div>
        </div>
      )}
      {children}
    </>
  );
}

export default AppWrapper;
