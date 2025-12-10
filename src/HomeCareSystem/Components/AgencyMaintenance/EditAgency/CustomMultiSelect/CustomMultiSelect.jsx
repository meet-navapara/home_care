import { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";

let openDropdownSetter = null; // Global variable to track open dropdown

export default function CustomMultiSelect({
  options = [],
  selectedValues = [],
  onChange,
  onDelete = () => {}, // Default to empty function to prevent errors
  placeholder = "Select Modules",
  disabled = false,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);

  const closeDropdown = () => setDropdownOpen(false);

  // Toggle Selection
  const handleSelection = (value) => {
    const newSelection = selectedValues.includes(value)
      ? selectedValues.filter((item) => item !== value)
      : [...selectedValues, value];

    // If an item is deselected, trigger onDelete with the removed value
    if (selectedValues.includes(value)) {
      onDelete([value]); // Pass the deleted value as an array
    }

    onChange(newSelection); // Pass the updated selection
  };

  // Update dropdown position
  const updatePosition = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 2,
        left: rect.left,
        width: rect.width,
      });
    }
  };

  // Toggle dropdown
  const toggleDropdown = (e) => {
    e.stopPropagation();

    if (!dropdownOpen) {
      // Close any previously opened dropdown
      if (openDropdownSetter && openDropdownSetter !== closeDropdown) {
        openDropdownSetter();
      }
      updatePosition();
      openDropdownSetter = closeDropdown;
      setDropdownOpen(true);
    } else {
      setDropdownOpen(false);
      openDropdownSetter = null; // Reset global setter when closing
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
        openDropdownSetter = null; // Reset global setter when closing
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [dropdownOpen]);

  // Update position on scroll
  useEffect(() => {
    if (dropdownOpen) {
      const handleScroll = () => updatePosition();
      window.addEventListener("scroll", handleScroll, true);
      window.addEventListener("resize", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll, true);
        window.removeEventListener("resize", handleScroll);
      };
    }
  }, [dropdownOpen]);

  const normalizedValues = Array.isArray(selectedValues)
    ? selectedValues
    : selectedValues
    ? String(selectedValues).split(",")
    : [];

  const normalizedStringValues = normalizedValues.map(String);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`${disabled ? "cursor-not-allowed !bg-[#eff2f7]" : ""} min-w-[150px] text-left bg-white border rounded form-select form-select-sm pe-4 w-full`}
        onClick={toggleDropdown}
           disabled={disabled}
      >
        {normalizedStringValues.length > 0 ? (
          <span>
            {normalizedStringValues.length === 1
              ? options.find(
                  (opt) => String(opt.value) === normalizedStringValues[0]
                )?.label
              : `${normalizedStringValues.length} selected`}
          </span>
        ) : (
          placeholder || "Select Modules"
        )}
      </button>

      {dropdownOpen &&
        ReactDOM.createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: "fixed",
              top: `${dropdownPosition.top}px`,
              left: `${dropdownPosition.left}px`,
              minWidth: `${dropdownPosition.width}px`,
              zIndex: 10,
              maxHeight: "100px",
              overflowY: "auto",
            }}
            className="bg-white border rounded shadow-lg"
          >
            {options.map((option) => (
              <label
                key={option.value}
                className="block px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center whitespace-nowrap"
              >
                <input
                  type="checkbox"
                  checked={selectedValues.includes(option.value)}
                  onChange={() => handleSelection(option.value)}
                  className="mr-2"
                  aria-label={`Select ${option.label}`}
               
                />
                {option.label}
              </label>
            ))}
          </div>,
          document.body
        )}
    </>
  );
}
