import { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa"; // 👈 icon for filter mode

let openDropdownSetter = null;

export default function MultiSelect({
  options,
  selectedValues,
  onChange,
  placeholder,
  iconMode = false, // 👈 new prop, default false
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const [alignRight, setAlignRight] = useState(false);

  const closeDropdown = () => {
    setDropdownOpen(false);
    setSearchTerm("");
  };

  const handleSelection = (value) => {
    let values = [];

    if (Array.isArray(selectedValues)) values = selectedValues;
    else if (typeof selectedValues === "string")
      values = selectedValues.split(",").map((v) => v.trim());
    else if (selectedValues !== undefined && selectedValues !== null)
      values = [selectedValues];

    const newSelection = values.includes(value)
      ? values.filter((item) => item !== value)
      : [...values, value];

    onChange(newSelection);
  };

  const handleSelectAll = (allSelected) => {
    if (allSelected) onChange([]);
    else onChange(filteredOptions.map((opt) => opt.value));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        closeDropdown();
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    if (dropdownOpen && buttonRef.current && dropdownRef.current) {
      setTimeout(() => {
        const buttonRect = buttonRef.current.getBoundingClientRect();
        const dropdown = dropdownRef.current.querySelector(".dropdown-panel");
        const dropdownWidth = dropdown?.offsetWidth || 240;
        const spaceRight = window.innerWidth - buttonRect.left;
        setAlignRight(spaceRight < dropdownWidth + 16);
      }, 10);
    }
  }, [dropdownOpen, options.length]);

  const filteredOptions = options?.filter((option) =>
    option.label?.toLowerCase().includes(searchTerm?.toLowerCase())
  );

  const allSelected =
    filteredOptions.length > 0 &&
    filteredOptions.every((opt) => selectedValues?.includes(opt.value));

  const partiallySelected =
    !allSelected &&
    filteredOptions.some((opt) => selectedValues?.includes(opt.value));

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`${
          iconMode
            ? "btn-padding btn btn-sm btn-primary py-[1px]" // 👈 filter icon button style
            : "w-full max-h-[15vh] overflow-y-scroll scrollbar-hidden pe-4 text-left bg-white form-select form-select-sm border rounded"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          if (!dropdownOpen) {
            if (openDropdownSetter && openDropdownSetter !== closeDropdown) {
              openDropdownSetter();
            }
            openDropdownSetter = closeDropdown;
            setDropdownOpen(true);
          } else setDropdownOpen(false);
        }}
      >
        {iconMode ? (
         <i data-tooltip="Select Columns" class="ri-equalizer-line text-xl"></i> // 👈 icon instead of text
        ) : (
          (() => {
            const normalizedValues = Array.isArray(selectedValues)
              ? selectedValues
              : selectedValues
              ? String(selectedValues).split(",")
              : [];

            const normalizedStringValues = normalizedValues.map(String);

            return normalizedStringValues.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {normalizedStringValues.length === 1
                  ? options.find(
                      (opt) => String(opt.value) === normalizedStringValues[0]
                    )?.label
                  : `${normalizedStringValues.length} selected`}
              </div>
            ) : placeholder ? (
              placeholder
            ) : (
              "Select Modules"
            );
          })()
        )}
      </button>

      {dropdownOpen && (
        <div
          className={`dropdown-panel absolute min-w-full w-max bg-white border rounded shadow-md mt-1 z-[999] ${
            alignRight ? "right-0 left-auto" : "left-0 right-auto"
          }`}
        >
          {/* Search input */}
          <div className="px-2 py-2 border-b">
            <input
              type="text"
              className="w-full border rounded px-2 py-1"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              autoFocus
            />
          </div>

          {/* Options */}
          <div
            className={`${
              filteredOptions.length > 5
                ? "overflow-y-scroll max-h-[30vh]"
                : "max-h-auto"
            }`}
          >
            {filteredOptions.length > 0 && (
              <label className="block px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center border-b">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = partiallySelected;
                  }}
                  onChange={() => handleSelectAll(allSelected)}
                  className="mr-2"
                />
                <span>Select All</span>
              </label>
            )}

            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => {
                const normalizedValues = Array.isArray(selectedValues)
                  ? selectedValues
                  : selectedValues
                  ? String(selectedValues).split(",")
                  : [];
                const isChecked = normalizedValues
                  .map(String)
                  .includes(String(option.value));

                return (
                  <label
                    key={option.value}
                    className="block px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleSelection(option.value)}
                      className="mr-2"
                    />
                    <span
                      className={`${
                        option.label?.length > 50
                          ? "text-wrap max-w-[300px]"
                          : ""
                      }`}
                    >
                      {option.label}
                    </span>
                  </label>
                );
              })
            ) : (
              <div className="px-4 py-2 text-gray-500 text-center">
                No options found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
