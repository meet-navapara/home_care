import React from "react";

export default function PatientIntakeCompleted() {
  return (
 <div className="row mb-3">
  <div className="col-12">
    <div className="card border-0 shadow-sm" style={{ borderRadius: "10px" }}>
      <div className="card-body d-flex justify-content-between align-items-center p-3">
        
        {/* LEFT TEXT */}
        <div>
          <h4 className="mb-1 fw-600 text-theme-red">
            Total Patients Intake Completed
          </h4>
          <small className="text-muted">
            Completed in last update cycle
          </small>
        </div>

        {/* RIGHT SIDE NUMBER */}
        <div className="text-end">
          <h2 className="fw-bold mb-0" style={{ color: "#2EB85C" }}>124</h2>

          <span className="badge mt-1" 
            style={{
              backgroundColor: "#DFF6E4",
              color: "#2EB85C",
              fontSize: "12px"
            }}
          >
            ✓ Completed
          </span>
        </div>

      </div>
    </div>
  </div>
</div>

  );
}
