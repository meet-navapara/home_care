import React from "react";
import { Link } from "react-router-dom";
import useMediaQuery from "../../../Utility/MediaQuery/useMediaQuery";

export default function Setup() {
  const isTab = useMediaQuery("(max-width: 768px)");
  const isMobile = useMediaQuery("(max-width: 500px)");

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="auth-page-wrapper text-center h-[70vh] flex items-center justify-center  pt-5">
          <div>
            <h3
              className={`${
                isTab
                  ? "text-[40px]"
                  : isMobile
                  ? "text-[30px]"
                  : " text-[70px]"
              }`}
            >
              Coming Soon
            </h3>

            <h3
              className={`${
                isTab
                  ? "text-[14px]"
                  : isMobile
                  ? "text-[12px]"
                  : " text-[18px]"
              }`}
            >
              We're working hard to bring this feature to you soon. <br />
              Stay tuned for updates!
            </h3>
            <Link className="text-blue-600 text-decoration-underline">
              info@itptek.com
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
