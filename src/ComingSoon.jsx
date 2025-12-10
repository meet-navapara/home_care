import React from "react";
import { Link } from "react-router-dom";
import useMediaQuery from "./Utility/MediaQuery/useMediaQuery";
import TestFormBuilder from "./TestFormBuilder";

export default function ComingSoon() {
  const isTab = useMediaQuery("(max-width: 768px)");
  const isMobile = useMediaQuery("(max-width: 500px)");
  const fields = JSON.parse(localStorage.getItem("formFields"));

  return (
    <div className="main-content">
      <div className="page-content">
        {fields ? (
          <TestFormBuilder />
        ) : (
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
                Access Denied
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
                Sorry, but you don't have access for this Module. <br /> Please
                contact the Administrator
              </h3>
              <Link className="text-blue-600 text-decoration-underline">
                info@itptek.com
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
