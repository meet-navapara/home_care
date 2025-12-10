import React from "react";

export default function Footer() {
  return (
    <>
      {/* END layout-wrapper */}
      <footer className="footer">
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-6 font-[500]">
              {new Date().getFullYear()} © Home Care Tool Box.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
