import React from "react";
import { useState } from "react";

export default function maskingValue({ value, onChange }) {
  const [inputValue, setInputValue] = useState(maskValue(value));

  // Function to mask API key except last 4 characters
  function maskValue(originalValue) {
    if (!originalValue) return "";
    const length = originalValue.length;
    return length > 4
      ? "*".repeat(length - 4) + originalValue.slice(-4)
      : originalValue;
  }

  const handleChange = (e) => {
    const newValue = e.target.value;

    // Update masked input state for UI
    setInputValue(maskValue(newValue));

    // Call parent function with actual value
    onChange(newValue);
  };

  return (
    <input
      autoComplete="off"
      type="text"
      id="apiKey"
      className="form-control form-control-sm w-100 w-100"
      placeholder="API Key"
      value={inputValue}
      onChange={handleChange}
    />
  );
}
