import React from "react";
import "./loader.css";
export default function Loader() {
  return (
    <div id="preloader" className="border-0 visible opacity-100">
      <div id="status">
        <div className="spinner-border text-primary avatar-sm" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    </div>
  );
}
