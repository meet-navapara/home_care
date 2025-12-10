import React, { useState, useEffect, useRef } from "react";
import { FIELD_TYPES } from "./FieldTypes";
import {
  EditorState,
  ContentState,
  convertFromHTML,
  convertToRaw,
} from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import draftToHtml from "draftjs-to-html";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ReactInputMask from "react-input-mask";
import Select from "react-select";

export default function FieldComponent({
  field,
  formData,
  onChange,
  validateOnSubmit,
  isPreview = false,
}) {
  const commonClasses =
    "w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500";
  const labelClasses = "block text-sm font-semibold text-gray-700 mb-2";
  const [value, setValue] = useState(() => {
    const initialValue = formData[field.id];
    if (["checkbox", "tags", "file"].includes(field.type)) {
      return initialValue
        ? Array.isArray(initialValue)
          ? initialValue
          : [initialValue]
        : [];
    }
    if (field.type === "date" && initialValue) {
      return new Date(initialValue) instanceof Date ? initialValue : "";
    }
    return initialValue || "";
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [tagsValue, setTagsValue] = useState("");
  const [fileErrors, setFileErrors] = useState([]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      console.log("Field:", field);
    }
  }, [field]);

  const isValidCSSUnit = (value) => {
    if (!value) return true;
    const regex = /^(\d*\.?\d+)(px|rem|em|%)$/;
    const multiRegex = /^((\d*\.?\d+)(px|rem|em|%)\s?){1,4}$/;
    return regex.test(value) || multiRegex.test(value.trim());
  };

  const hasFontStyles = [
    "customButton",
    "headerText",
    "label",
    "paragraph",
    "select",
    "tags",
    "checkbox",
    "radio",
    "text",
    "email",
    "number",
    "phone",
    "password",
    "textarea",
    "fieldset",
    "rating",
    "date",
    "signature",
    "website",
    "file",
    "range",
    "saveDraftButton",
  ].includes(field.type);

  const hasPadding = !["paragraph", "lineBreak"].includes(field.type);

  const containerStyle = {
    margin: isValidCSSUnit(field.margin) ? field.margin : "8px",
    ...(hasPadding && {
      padding: isValidCSSUnit(field.padding) ? field.padding : "8px",
    }),
  };

  const textStyle = hasFontStyles
    ? {
        fontSize: isValidCSSUnit(field.fontSize) ? field.fontSize : "16px",
        fontWeight: field.fontWeight || "400",
      }
    : {};

  // Only validate when form is submitted
  useEffect(() => {
    if (validateOnSubmit > 0) {
      validateField();
    }
  }, [validateOnSubmit]);

  const validateField = () => {
    setError("");
    setFileErrors([]);

    if (field.required && validateOnSubmit > 0) {
      if (!value || (Array.isArray(value) && value.length === 0)) {
        setError(field.errorMessage || "This field is required");
        return;
      }
      if (field.type === "email" && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          setError(field.errorMessage || "Please enter a valid email");
          return;
        }
      }
      if (field.type === "password" && value) {
        if (value.length < 6) {
          setError(
            field.errorMessage || "Password must be at least 6 characters"
          );
          return;
        }
      }
    }
  };

  const handleChange = (newValue) => {
    setValue(newValue);
    onChange(field.id, newValue);
    // Clear error if field is filled (for real-time error clearing)
    if (
      field.required &&
      newValue &&
      (!Array.isArray(newValue) || newValue.length > 0)
    ) {
      setError("");
      setFileErrors([]);
    }
  };

  const getLabelPositionStyle = () => {
    switch (field.labelPosition || "Top") {
      case "Top":
        return "block mb-1";
      case "Left":
        return "inline-block mr-4 align-top";
      case "Right":
        return "inline-block ml-4 align-top";
      case "Bottom":
        return "block mt-2";
      default:
        return "block mb-1";
    }
  };

  const renderFieldWithLabel = (label, content) => {
    if (field.hideLabel) {
      return (
        <div className="mb-2">
          {content}
          {(error || fileErrors.length > 0) && (
            <div className="invalid-feedback block text-red-500 text-sm mt-1">
              {error && <p>{error}</p>}
              {fileErrors.map((err, index) => (
                <p key={index}>{err}</p>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="mb-2">
        {field.labelPosition === "Top" || field.labelPosition === "Bottom" ? (
          <>
            {field.labelPosition === "Top" && (
              <label
                className={`text-sm font-medium text-[#000] ${getLabelPositionStyle()}`}
                style={textStyle}
              >
                {label}{" "}
                {field.required && <span className="text-red-500">*</span>}
              </label>
            )}
            {content}
            {(error || fileErrors.length > 0) && (
              <div className="invalid-feedback block text-red-500 text-sm mt-1">
                {error && <p>{error}</p>}
                {fileErrors.map((err, index) => (
                  <p key={index}>{err}</p>
                ))}
              </div>
            )}
            {field.labelPosition === "Bottom" && (
              <label
                className={`text-sm font-medium text-[#000] ${getLabelPositionStyle()}`}
                style={textStyle}
              >
                {label}{" "}
                {field.required && <span className="text-red-500">*</span>}
              </label>
            )}
          </>
        ) : (
          <div className="flex items-center">
            {field.labelPosition === "Left" && (
              <label
                className={`text-sm font-medium text-[#000] ${getLabelPositionStyle()}`}
                style={textStyle}
              >
                {label}{" "}
                {field.required && <span className="text-red-500">*</span>}
              </label>
            )}
            {content}
            {(error || fileErrors.length > 0) && (
              <div className="invalid-feedback block text-red-500 text-sm mt-1">
                {error && <p>{error}</p>}
                {fileErrors.map((err, index) => (
                  <p key={index}>{err}</p>
                ))}
              </div>
            )}
            {field.labelPosition === "Right" && (
              <label
                className={`text-sm font-medium text-[#000] ${getLabelPositionStyle()}`}
                style={textStyle}
              >
                {label}{" "}
                {field.required && <span className="text-red-500">*</span>}
              </label>
            )}
          </div>
        )}
      </div>
    );
  };

  const [editorState, setEditorState] = useState(() => {
    if (field.editorType === "editor") {
      const blocksFromHTML = convertFromHTML(field.textEditor || "");
      const contentState = ContentState.createFromBlockArray(
        blocksFromHTML.contentBlocks,
        blocksFromHTML.entityMap
      );
      return EditorState.createWithContent(contentState);
    }
    return null;
  });

  switch (field.type) {
    case "customButton":
      const themeColors =
        FIELD_TYPES.customButton.themeColors[field.theme] ||
        FIELD_TYPES.customButton.themeColors.Primary;
      const backgroundStyle =
        field.backgroundType === "gradient"
          ? `bg-gradient-to-r from-[${
              field.gradientFrom || themeColors.gradientFrom
            }] to-[${field.gradientTo || themeColors.gradientTo}]`
          : `bg-[${field.backgroundColor || themeColors.backgroundColor}]`;
      const hoverStyle =
        field.backgroundType === "gradient"
          ? `hover:from-[${
              field.gradientFrom || themeColors.gradientFrom
            }] hover:to-[${field.gradientTo || themeColors.gradientTo}]`
          : "hover:brightness-90";
      const textStyleWithButton = {
        ...textStyle,
        color: field.textColor || themeColors.textColor,
      };
      const sizeClasses =
        field.size === "Small"
          ? "text-sm"
          : field.size === "Large"
          ? "text-lg"
          : "text-base";
      const blockClass = field.blockButton ? "w-full" : "w-auto";
      const buttonType =
        field.action === "Submit"
          ? "submit"
          : field.action === "Reset"
          ? "reset"
          : "button";
      const isDisabled =
        field.disableOnFormInvalid && validateOnSubmit && error;

      return (
        <div data-title={field.tooltip || ""}>
          <button
            type={buttonType}
            className={`flex items-center justify-center ${blockClass} ${backgroundStyle} ${sizeClasses} ${hoverStyle} rounded-lg transition-colors font-semibold`}
            style={{ ...containerStyle, ...textStyleWithButton }}
            disabled={isDisabled}
            tabIndex={field.tabIndex || 0}
          >
            {field.leftIcon && <i className={`${field.leftIcon} mr-2`}></i>}
            {field.label}
            {field.rightIcon && <i className={`${field.rightIcon} ml-2`}></i>}
          </button>
        </div>
      );

    case "saveDraftButton":
      return (
        <div data-title="Save as Draft" className="text-center">
          <button
            type="button"
            className="flex items-center justify-center bg-[#2563eb] text-white rounded-lg transition-colors px-4 py-2"
            onClick={() => onChange(field.id, "saveDraft")}
          >
            <i className="ri-save-line mr-2"></i>
            Save Draft
          </button>
        </div>
      );

    case "headerText":
      return (
        <>
          {!field?.hideLabel && (
            <div style={containerStyle}>
              <h3
                className="text-xl font-semibold text-gray-900"
                style={textStyle}
              >
                {field.label}
              </h3>
            </div>
          )}
        </>
      );

    case "text":
    case "email":
    case "website":
      return renderFieldWithLabel(
        field.label,
        <input
          type={field.type === "website" ? "url" : field.type}
          placeholder={field.placeholder || ""}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          maxLength={field.type === "text" ? field.maxLength : undefined}
          className={`${commonClasses} form-control ${
            error ? "is-invalid !border-red-500" : ""
          }`}
          style={{ padding: field.padding || "8px" }}
          disabled={!isPreview}
        />
      );

    case "number":
      return renderFieldWithLabel(
        field.label,
        <input
          type="number"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          min={field.min || 0}
          max={field.max || 100}
          placeholder={field.placeholder || ""}
          className={`${commonClasses} form-control ${
            error ? "is-invalid !border-red-500" : ""
          }`}
          style={{ ...textStyle, padding: field.padding || "8px" }}
          disabled={!isPreview}
        />
      );

    case "phone":
      const applyMask = (value, mask) => {
        if (!value && value !== 0) return "";
        if (!mask) return value;
        let maskedValue = value.toString();
        let maskIndex = 0;
        for (let i = 0; i < mask.length && i < maskedValue.length; i++) {
          if (mask[i] === "9") {
            maskedValue =
              maskedValue.slice(0, maskIndex) +
              maskedValue[maskIndex] +
              maskedValue.slice(maskIndex + 1);
            maskIndex++;
          } else {
            maskedValue =
              maskedValue.slice(0, maskIndex) +
              mask[i] +
              maskedValue.slice(maskIndex);
            maskIndex++;
          }
        }
        return maskedValue.slice(0, mask.length);
      };

      return renderFieldWithLabel(
        field.label,
        <ReactInputMask
          mask={field.inputMask || "(999) 999-9999"}
          value={value}
          onChange={(e) => {
            const rawValue = e.target.value.replace(/[^0-9]/g, "");
            const newValue = rawValue === "" ? "" : rawValue;
            handleChange(newValue);
          }}
          placeholder={field.placeholder || ""}
          className={`${commonClasses} form-control ${
            error ? "is-invalid !border-red-500" : ""
          }`}
          style={{ ...textStyle, padding: field.padding || "8px" }}
          disabled={!isPreview}
        />
      );

    case "password":
      return renderFieldWithLabel(
        field.label,
        <div className="relative w-full">
          <input
            type={showPassword ? "text" : "password"}
            placeholder={field.placeholder || ""}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            maxLength={field.maxLength || 50}
            className={`${commonClasses} ${
              error ? "border-red-500" : ""
            } pr-10`}
            style={{ padding: field.padding || "8px" }}
            disabled={!isPreview}
          />
          {field.showPasswordToggle && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-2 py-1 text-gray-700 rounded hover:transform hover:scale-105 transition-transform"
            >
              <i
                className={`ri-eye-${
                  showPassword ? "off-fill" : "fill"
                } text-xl`}
              ></i>
            </button>
          )}
        </div>
      );

    case "textarea":
      return renderFieldWithLabel(
        field.label,
        field.editorType === "editor" ? (
          <div
            className="border border-gray-300 rounded p-2"
            style={{ ...containerStyle, padding: 0 }}
          >
            <Editor
              editorState={editorState}
              onEditorStateChange={(newState) => {
                setEditorState(newState);
                const html = draftToHtml(
                  convertToRaw(newState.getCurrentContent())
                );
                handleChange(html);
              }}
              toolbarClassName="toolbarClassName"
              wrapperClassName="wrapperClassName"
              editorClassName="editorClassName min-h-[150px] px-2"
              readOnly={!isPreview}
              toolbarHidden={!isPreview}
              editorStyle={textStyle}
            />
          </div>
        ) : (
          <textarea
            rows={field.rows || 4}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            className={`${commonClasses} form-control ${
              error ? "is-invalid !border-red-500" : ""
            }`}
            style={{ ...textStyle, padding: field.padding || "8px" }}
            disabled={!isPreview}
          />
        )
      );

    case "select":
      const selectOptions =
        field.options?.map((option) => ({
          value: option.value || option.label,
          label: option.label,
        })) || [];
      const selectedOption =
        selectOptions.find((opt) => opt.value === value) || null;

      return renderFieldWithLabel(
        field.label,
        <Select
          options={selectOptions}
          value={selectedOption}
          onChange={(selected) => handleChange(selected ? selected.value : "")}
          className={`form-control ${
            error ? "is-invalid !border-red-500" : ""
          }`}
          classNamePrefix="react-select"
          isDisabled={!isPreview}
          isClearable
          placeholder={field.placeholder || "Select an option"}
          styles={{
            control: (base) => ({
              ...base,
              ...textStyle,
              padding: field.padding || "2px",
              borderRadius: "0.375rem",
            }),
          }}
        />
      );

    case "radio":
      return renderFieldWithLabel(
        field.label,
        <div className="space-y-2" style={{ ...containerStyle, padding: 0 }}>
          {field.options?.map((option, index) => (
            <div key={index} className="flex items-center">
              <input
                type="radio"
                name={`radio-${field.id}`}
                value={option.value || option.label}
                checked={value === (option.value || option.label)}
                onChange={(e) => handleChange(e.target.value)}
                className="mr-2"
                disabled={!isPreview}
                required={field.required && index === 0}
                style={textStyle}
              />
              <label style={textStyle}>{option.label}</label>
            </div>
          ))}
          {error && (
            <p className="invalid-feedback block text-red-500 text-sm mt-1">
              {error}
            </p>
          )}
        </div>
      );

    case "checkbox":
      return renderFieldWithLabel(
        field.label,
        <div className="space-y-2" style={{ ...containerStyle, padding: 0 }}>
          {field.options?.map((option, index) => (
            <div key={index} className="flex items-center">
              <input
                type="checkbox"
                value={option.value || option.label}
                checked={value.includes(option.value || option.label)}
                onChange={(e) => {
                  const newValue = e.target.checked
                    ? [...value, e.target.value]
                    : value.filter((v) => v !== e.target.value);
                  handleChange(newValue);
                }}
                className="mr-2"
                disabled={!isPreview}
                style={textStyle}
              />
              <label style={textStyle}>{option.label}</label>
            </div>
          ))}
          {error && (
            <p className="invalid-feedback block text-red-500 text-sm mt-1">
              {error}
            </p>
          )}
        </div>
      );

    case "image":
      return renderFieldWithLabel(
        field.label,
        <div className="w-full" style={containerStyle}>
          {field.src ? (
            <img
              src={field.src}
              alt={field.alt || "Image"}
              className="w-full h-48 object-cover rounded-lg"
              style={textStyle}
            />
          ) : (
            <div
              className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center"
              style={textStyle}
            >
              <span className="text-gray-500">No image provided</span>
            </div>
          )}
        </div>
      );

    case "date":
      const getMaskFromFormat = (format) => {
        return format
          .replace(/yyyy/g, "9999")
          .replace(/yy/g, "99")
          .replace(/MM/g, "99")
          .replace(/dd/g, "99")
          .replace(/HH/g, "99")
          .replace(/hh/g, "99")
          .replace(/mm/g, "99")
          .replace(/[-/:\s]/g, "$&");
      };

      const DateInput = React.forwardRef(
        (
          { value, onClick, onChange, placeholder, className, dateFormat },
          ref
        ) => (
          <ReactInputMask
            mask={getMaskFromFormat(dateFormat || "MM/dd/yyyy")}
            maskChar={null}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={className}
            ref={ref}
            onClick={onClick}
          />
        )
      );

      const format = field.dateFormat || "MM/dd/yyyy";
      const dateTimeType = field.dateTimeType || "date";

      const isValidDate = (date) => date instanceof Date && !isNaN(date);

      const getSelectedDate = () => {
        if (!value) return null;
        try {
          if (format === "HH:mm") {
            return new Date(`1970-01-01T${value}`);
          }
          if (format === "MM/dd/yyyy HH:mm") {
            const [datePart, timePart = "00:00"] = value.split(" ");
            const [month, day, year] = datePart.split("/");
            return new Date(`${year}-${month}-${day}T${timePart}`);
          }
          if (format === "MM/dd/yyyy") {
            const [month, day, year] = value.split("/");
            return new Date(`${year}-${month}-${day}`);
          }
          const fallbackDate = new Date(value);
          return isValidDate(fallbackDate) ? fallbackDate : null;
        } catch {
          return null;
        }
      };

      const handleFormattedChange = (date) => {
        let formattedValue = "";
        if (date) {
          try {
            if (format === "HH:mm") {
              formattedValue = date.toTimeString().slice(0, 5);
            } else if (format === "MM/dd/yyyy HH:mm") {
              const pad = (n) => (n < 10 ? "0" + n : n);
              formattedValue = `${pad(date.getMonth() + 1)}/${pad(
                date.getDate()
              )}/${date.getFullYear()} ${pad(date.getHours())}:${pad(
                date.getMinutes()
              )}`;
            } else if (format === "MM/dd/yyyy") {
              const pad = (n) => (n < 10 ? "0" + n : n);
              formattedValue = `${pad(date.getMonth() + 1)}/${pad(
                date.getDate()
              )}/${date.getFullYear()}`;
            } else {
              formattedValue = date.toISOString();
            }
          } catch {
            formattedValue = "";
          }
        }
        handleChange(formattedValue);
      };

      const selectedDate = getSelectedDate();

      return renderFieldWithLabel(
        field.label,
        <DatePicker
          className="w-full"
          selected={isValidDate(selectedDate) ? selectedDate : null}
          onChange={handleFormattedChange}
          showTimeSelect={["datetime-local", "time"].includes(dateTimeType)}
          showTimeSelectOnly={dateTimeType === "time"}
          timeIntervals={15}
          timeCaption="Time"
          dateFormat={format}
          placeholderText={field.placeholder || format}
          customInput={
            <DateInput
              className={`${commonClasses} form-control ${
                error ? "is-invalid !border-red-500" : ""
              }`}
              dateFormat={format}
              style={{ ...textStyle, padding: field.padding || "8px" }}
            />
          }
          showMonthDropdown={dateTimeType !== "time"}
          showYearDropdown={dateTimeType !== "time"}
          dropdownMode="select"
          popperPlacement="bottom-start"
          isClearable
          disabled={!isPreview}
        />
      );

    case "signature":
      const canvasRef = useRef(null);
      const [isDrawing, setIsDrawing] = useState(false);
      const [signatureData, setSignatureData] = useState("");
      const [isEmpty, setIsEmpty] = useState(true);

      useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }, [isEmpty]);

      const getCoordinates = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.type.includes("touch")
          ? e.touches[0].clientX
          : e.clientX;
        const clientY = e.type.includes("touch")
          ? e.touches[0].clientY
          : e.clientY;
        return {
          x: (clientX - rect.left) * (canvas.width / rect.width),
          y: (clientY - rect.top) * (canvas.height / rect.height),
        };
      };

      const startDrawing = (e) => {
        e.preventDefault();
        setIsDrawing(true);
        setIsEmpty(false);
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const { x, y } = getCoordinates(e);
        ctx.beginPath();
        ctx.moveTo(x, y);
      };

      const draw = (e) => {
        if (!isDrawing) return;
        e.preventDefault();
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const { x, y } = getCoordinates(e);
        ctx.lineTo(x, y);
        ctx.stroke();
        const dataURL = canvas.toDataURL("image/png");
        setSignatureData(dataURL);
        handleChange(dataURL);
      };

      const stopDrawing = (e) => {
        if (!isDrawing) return;
        e.preventDefault();
        setIsDrawing(false);
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        ctx.beginPath();
      };

      const clearSignature = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        setSignatureData("");
        setIsEmpty(true);
        handleChange("");
      };

      return renderFieldWithLabel(
        field.label,
        <div
          className="max-w-2xl mx-auto p-6 bg-white rounded-lg relative"
          style={containerStyle}
        >
          <div className="border-2 border-gray-300 rounded-lg p-3 bg-gray-50">
            <div className="bg-white border-2 border-dashed border-gray-400 rounded-lg relative">
              <canvas
                ref={canvasRef}
                className="block w-full h-48 cursor-crosshair touch-none"
                style={{ touchAction: "none", ...textStyle }}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />
              {isEmpty && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <p className="text-gray-400 text-lg font-medium text-center">
                    Sign here with your mouse or finger
                  </p>
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600 mt-2 text-center">
              Draw your signature above. Use mouse on desktop or finger on
              mobile.
            </p>
            <div className="flex flex-wrap mt-2 gap-3 justify-center">
              <button
                type="button"
                onClick={clearSignature}
                className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Clear
              </button>
            </div>
          </div>
          {error && (
            <p className="invalid-feedback block text-red-500 text-sm mt-1">
              {error}
            </p>
          )}
        </div>
      );

    case "rating":
      return renderFieldWithLabel(
        field.label,
        <div
          className="flex space-x-1"
          style={{ ...containerStyle, padding: 0 }}
        >
          {[...Array(field.max || 5)].map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleChange(index + 1)}
              className={`text-2xl ${
                (value || 0) > index ? "text-yellow-400" : "text-gray-300"
              }`}
              style={textStyle}
              disabled={!isPreview}
            >
              ★
            </button>
          ))}
          {error && (
            <p className="invalid-feedback block text-red-500 text-sm mt-1">
              {error}
            </p>
          )}
        </div>
      );

    case "tags":
      return renderFieldWithLabel(
        field.label || FIELD_TYPES.tags.defaultProps.label,
        <div className="w-full" style={{ ...containerStyle, padding: 0 }}>
          <div className="flex flex-wrap items-center gap-2 bg-white border border-gray-300 rounded-lg p-2">
            {(value || []).map((tag, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded flex items-center"
                style={textStyle}
              >
                {tag}
                {isPreview && (
                  <button
                    type="button"
                    onClick={() => {
                      const newTags = value.filter((t) => t !== tag);
                      handleChange(newTags);
                    }}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
            <input
              type="text"
              placeholder={
                field.placeholder || FIELD_TYPES.tags.defaultProps.placeholder
              }
              value={tagsValue}
              onChange={(e) => {
                const newTag = e.target.value.trim();
                setTagsValue(newTag);
                if (newTag && value.includes(newTag)) {
                  setError("This tag already exists!");
                } else {
                  setError("");
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  const newTag = tagsValue.trim();
                  if (newTag && newTag.length >= 2 && !value.includes(newTag)) {
                    const newTags = [...value, newTag];
                    handleChange(newTags);
                    setTagsValue("");
                  } else if (newTag.length < 2 && newTag) {
                    setError("Tag must be at least 2 characters long!");
                  }
                }
              }}
              className={`flex-grow border-none p-0 focus:outline-none ${
                error ? "border-red-500" : ""
              }`}
              disabled={!isPreview}
              style={{ minWidth: "50px", ...textStyle }}
            />
          </div>
          {tagsValue && !error && (
            <p className="text-gray-500 text-sm mt-1">
              Type at least 2 characters and press Enter to add a tag.
            </p>
          )}
          {error && (
            <p className="invalid-feedback block text-red-500 text-sm mt-1">
              {error}
            </p>
          )}
        </div>
      );

    case "file":
    case "fileUpload":
      const parseSizeToBytes = (size) => {
        if (!size || size === "0") return 0;
        const match = size.match(/^(\d*\.?\d+)(KB|MB|GB)$/i);
        if (!match) return parseFloat(size);
        const value = parseFloat(match[1]);
        const unit = match[2].toUpperCase();
        switch (unit) {
          case "KB":
            return value * 1024;
          case "MB":
            return value * 1024 * 1024;
          case "GB":
            return value * 1024 * 1024 * 1024;
          default:
            return value;
        }
      };

      const minSizeBytes = parseSizeToBytes(field.minImageSize);
      const maxSizeBytes = parseSizeToBytes(field.maxImageSize);

      const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (!files.length) {
          setFileErrors([]);
          handleChange(field.multiple ? [] : "");
          return;
        }

        const errors = [];
        const validFileNames = [];

        files.forEach((file) => {
          const fileSizeBytes = file.size;
          if (minSizeBytes > 0 && fileSizeBytes < minSizeBytes) {
            errors.push(
              `File "${file.name}" is too small (minimum ${field.minImageSize})`
            );
          } else if (maxSizeBytes > 0 && fileSizeBytes > maxSizeBytes) {
            errors.push(
              `File "${file.name}" is too large (maximum ${field.maxImageSize})`
            );
          } else {
            validFileNames.push(file.name);
          }
        });

        setFileErrors(errors);
        handleChange(field.multiple ? validFileNames : validFileNames[0] || "");
        if (field.required && validFileNames.length > 0) {
          setError("");
        }
      };

      return renderFieldWithLabel(
        field.label,
        <div className="w-full" style={{ ...containerStyle, padding: 0 }}>
          <input
            type="file"
            accept={field.accept || "*/*"}
            onChange={handleFileChange}
            className={`${commonClasses} form-control ${
              error || fileErrors.length > 0 ? "is-invalid !border-red-500" : ""
            }`}
            style={{ ...textStyle, padding: field.padding || "8px" }}
            disabled={!isPreview}
            multiple={field.multiple}
          />
          {(value?.length > 0 || value) &&
            !error &&
            fileErrors.length === 0 && (
              <div className="mt-2 text-sm text-gray-600" style={textStyle}>
                <p>Selected:</p>
                <ul className="list-disc pl-5">
                  {(field.multiple ? value : [value]).map((fileName, index) => (
                    <li key={index}>{fileName}</li>
                  ))}
                </ul>
              </div>
            )}
        </div>
      );

    case "range":
      return renderFieldWithLabel(
        field.label,
        <div className="w-full" style={{ ...containerStyle, padding: 0 }}>
          <input
            type="range"
            min={field.min || 0}
            max={field.max || 100}
            step={field.step || 1}
            value={value || field.min || 0}
            onChange={(e) => handleChange(parseInt(e.target.value))}
            className={`${commonClasses} form-control ${
              error ? "is-invalid !border-red-500" : ""
            }`}
            style={{ ...textStyle, padding: field.padding || "8px" }}
            disabled={!isPreview}
          />
          <div className="text-sm text-gray-600 mt-1" style={textStyle}>
            Value: {value || field.min || 0}
          </div>
        </div>
      );

    case "lineBreak":
      return (
        <hr
          className="my-4 border-gray-300"
          style={{ margin: field.margin || "0" }}
        />
      );

    case "label":
      return !field.hideLabel ? (
        <div style={containerStyle}>
          <h3 className="text-xl font-semibold text-gray-900" style={textStyle}>
            {field.label}
          </h3>
        </div>
      ) : null;

    case "paragraph":
      return (
        <div style={containerStyle}>
          <p
            className="text-gray-700"
            style={textStyle}
            dangerouslySetInnerHTML={{ __html: field.textEditor || field.text }}
          />
        </div>
      );

    case "fieldset":
      return (
        <div style={containerStyle}>
          <fieldset className="border border-gray-300 p-4 rounded-lg">
            {!field.hideLabel && (
              <legend className={labelClasses} style={textStyle}>
                {field.legend || field.label}
              </legend>
            )}
            {field.fields?.length > 0 ? (
              <div className="space-y-4">
                {field.fields.map((subField, index) => (
                  <FieldComponent
                    key={index}
                    field={subField}
                    formData={formData}
                    onChange={onChange}
                    validateOnSubmit={validateOnSubmit}
                    isPreview={isPreview}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-500" style={textStyle}>
                No fields added to fieldset
              </p>
            )}
          </fieldset>
        </div>
      );

    case "twoColumns":
    case "threeColumns":
    case "fourColumns":
    case "fiveColumns":
    case "sixColumns":
      const columns = parseInt(
        field.columns || field.type.match(/\d+/)?.[0] || 2
      );
      return (
        <div style={containerStyle}>
          {!field.hideLabel && (
            <label className={labelClasses} style={textStyle}>
              {field.label}
            </label>
          )}
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
          >
            {field.fields?.length > 0 ? (
              field.fields.map((subField, index) => (
                <FieldComponent
                  key={index}
                  field={subField}
                  formData={formData}
                  onChange={onChange}
                  validateOnSubmit={validateOnSubmit}
                  isPreview={isPreview}
                />
              ))
            ) : (
              <p className="text-gray-500 col-span-full" style={textStyle}>
                No fields added to this row
              </p>
            )}
          </div>
        </div>
      );

    default:
      return (
        <div className="mb-4 text-gray-500" style={containerStyle}>
          [Field type "{field.type}" not supported in preview]
        </div>
      );
  }
}
