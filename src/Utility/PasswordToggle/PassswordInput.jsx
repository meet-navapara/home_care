import { useState, useEffect } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const PassswordInput = ({
  register,
  name,
  apiErrors,
  onChange,
  placeholder = "",
  value,
  className,
}) => {
  const { showPassword, togglePassword } = usePasswordToggle();
  const location = useLocation();
  const pathname = location.pathname;

  // ✅ Maintain internal value
  const [internalValue, setInternalValue] = useState(value || "");

  useEffect(() => {
    setInternalValue(value || ""); // ✅ Sync with parent value
  }, [value]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
    if (onChange) onChange(e); // ✅ Call parent onChange if available
  };

  return (
    <div className="relative w-100">
      <input
        autoComplete="off"
        {...(register ? register(name) : {})}
        name={name || ""}
        type={showPassword ? "text" : "password"}
        className={
          className ||
          `form-control ${
            pathname === "/login" || pathname === "/reset-password"
              ? ""
              : "form-control-sm"
          } ${apiErrors ? "is-invalid" : ""}`
        }
        {...(onChange ? { onChange: handleChange } : {})}
        placeholder={placeholder}
        {...(onChange ? { value: internalValue } : {})} // ✅ Always retains typed value
      />
      <button
        type="button"
        className="absolute right-3 top-1/2 transform -translate-y-1/2"
        onClick={togglePassword}
      >
        {showPassword ? <FaEye /> : <FaEyeSlash />}
      </button>
    </div>
  );
};

export default PassswordInput;

// ✅ Custom Hook for Password Toggle
const usePasswordToggle = () => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword((prev) => !prev);
  return { showPassword, togglePassword };
};
