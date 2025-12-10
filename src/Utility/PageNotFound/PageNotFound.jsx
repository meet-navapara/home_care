import React from "react";
import UseTitle from "../UseTitle/UseTitle";

export default function PageNotFound() {
  return (
    <div className="main-content">
      <div className="page-content">
    <div className="auth-page-wrapper text-center h-[80vh] flex items-center justify-center">
      <UseTitle formattedTitle="Page Not Found" />
      <div>
        <h3 className="text-[200px]">404</h3>

        <h3 className="text-[30px]">Page not Found</h3>
      </div>
      </div>
      </div>
    </div>
  );
}
