import { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";

export default function CustomMultiOfficeSelect({
  options,
  selectedValues,
  onChange,
  onDelete,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [deletedValues, setDeletedValues] = useState([]);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);

  const handleSelection = (value) => {
    const isSelected = selectedValues?.includes(value);
    const newSelection = isSelected
      ? selectedValues.filter((item) => item !== value)
      : [...selectedValues, value];

    if (isSelected) {
      setDeletedValues((prev) => [...prev, value]);
      onDelete?.([...deletedValues, value]);
    }

    onChange(newSelection);
  };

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

  const toggleDropdown = (e) => {
    e.stopPropagation();
    if (!dropdownOpen) {
      updatePosition();
    }
    setDropdownOpen(!dropdownOpen);
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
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
        className="min-w-[150px] pe-4 text-left bg-white form-select form-select-sm border rounded w-full"
        onClick={toggleDropdown}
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
          "Select Offices"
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
              zIndex: 99999,
              maxHeight: "300px",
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
                  checked={selectedValues?.includes(option.value)}
                  onChange={() => handleSelection(option.value)}
                  className="mr-2"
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
