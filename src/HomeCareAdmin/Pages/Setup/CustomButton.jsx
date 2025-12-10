import React from "react";

export default function CustomButton({ data }) {
  return (
    <div className="mb-2">
      <button type="button" className="btn btn-primary">
        {data.label || "Click Me!"}
      </button>
    </div>
  );
}