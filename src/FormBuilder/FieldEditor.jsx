import React, { useState, useEffect, Fragment } from "react";
import { FIELD_TYPES } from "./FieldTypes";
import { EditorState, convertToRaw, ContentState } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import draftToHtml from "draftjs-to-html";

export default function FieldEditor({
  field,
  onUpdate,
  onClose,
  parentPath = [],
}) {
  const [editedField, setEditedField] = useState({ ...field });
  const [isOpen, setIsOpen] = useState(false);

  // Animate the off-canvas panel when it opens
  useEffect(() => {
    setIsOpen(true);
  }, []);

  const handleUpdate = () => {
    // Validate styling properties before updating
    const { fontSize, margin, padding, minImageSize, maxImageSize } =
      editedField;
    const singleCssUnitRegex = /^(\d*\.?\d+)(px|rem|em|%)$/;
    const multiCssUnitRegex = /^((\d*\.?\d+)(px|rem|em|%)\s?){1,4}$/;
    // const positiveNumberRegex = /^\d+$/;

    if (fontSize && !singleCssUnitRegex.test(fontSize)) {
      // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
      alert("Please enter a valid fontSize (e.g., 16px, 1rem)");
      return;
    }
    if (margin && !multiCssUnitRegex.test(margin)) {
      // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
      alert("Please enter a valid margin (e.g., 8px, 1rem, 8px 16px)");
      return;
    }
    if (padding && !multiCssUnitRegex.test(padding)) {
      // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
      alert("Please enter a valid padding (e.g., 8px, 1rem, 8px 16px)");
      return;
    }
    // if (editedField.type === "file") {
    //   if (
    //     !positiveNumberRegex.test(minImageSize) ||
    //     !positiveNumberRegex.test(maxImageSize)
    //   ) {
    //     alert("Please enter valid minimum and maximum image sizes in bytes");
    //     return;
    //   }
    //   if (parseInt(minImageSize) >= parseInt(maxImageSize)) {
    //     alert("Minimum image size must be less than maximum image size");
    //     return;
    //   }
    // }

    onUpdate(editedField, parentPath);
    setIsOpen(false);
    setTimeout(onClose, 300);
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 300);
  };

  const updateField = (key, value) => {
    setEditedField((prev) => ({ ...prev, [key]: value }));
  };

  const updateOptions = (options) => {
    setEditedField((prev) => ({ ...prev, options }));
  };

  const updateTags = (tags) => {
    setEditedField((prev) => ({ ...prev, tags }));
  };

  // Define field types with specific styling properties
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
  ].includes(editedField.type);

  const hasPadding = !["paragraph", "lineBreak"].includes(editedField.type);

  // Default padding values for customButton sizes
  const buttonSizePadding = {
    Small: "4px 8px",
    Medium: "8px 16px",
    Large: "12px 24px",
  };

  return (
    <div className="fixed inset-0 z-[10000]">
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 bg-opacity-50`}
        onClick={(e) => {
          e.stopPropagation();
          handleClose();
        }}
      ></div>

      {/* Off-Canvas Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[50%] glass-effect bg-white p-6 overflow-y-auto transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-[#000]">Edit Field</h3>
          <button
            type="button"
            onClick={handleClose}
            className="text-[#000] hover:text-gray-700 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          {/* Label - Common for all field types */}
          <div>
            <label className="block text-sm font-medium text-[#000] mb-2">
              Label
            </label>
            <input
              type="text"
              value={editedField.label || ""}
              onChange={(e) => updateField("label", e.target.value)}
              className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Hide Label Checkbox */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="hideLabel"
              checked={editedField.hideLabel || false}
              onChange={(e) => updateField("hideLabel", e.target.checked)}
              className="mr-2 text-blue-500 focus:ring-blue-500"
            />
            <label
              htmlFor="hideLabel"
              className="text-sm font-medium text-[#000]"
            >
              Hide Label
            </label>
          </div>

          {/* Custom Button Properties */}
          {editedField.type === "customButton" && (
            <>
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Action
                </label>
                <select
                  value={editedField.action || "Submit"}
                  onChange={(e) => updateField("action", e.target.value)}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Submit">Submit</option>
                  <option value="Save in state">Save in state</option>
                  <option value="Event">Event</option>
                  <option value="Custom">Custom</option>
                  <option value="Reset">Reset</option>
                  <option value="OAuth">OAuth</option>
                  <option value="POST to URL">POST to URL</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="disableOnFormInvalid"
                  checked={editedField.disableOnFormInvalid || false}
                  onChange={(e) =>
                    updateField("disableOnFormInvalid", e.target.checked)
                  }
                  className="mr-2 text-blue-500 focus:ring-blue-500"
                />
                <label
                  htmlFor="disableOnFormInvalid"
                  className="text-sm font-medium text-[#000]"
                >
                  Disable on Form Invalid
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Theme
                </label>
                <select
                  value={editedField.theme || "Primary"}
                  onChange={(e) => {
                    const newTheme = e.target.value;
                    const themeColors =
                      FIELD_TYPES.customButton.themeColors[newTheme] ||
                      FIELD_TYPES.customButton.themeColors.Primary;
                    updateField("theme", newTheme);
                    updateField("backgroundColor", themeColors.backgroundColor);
                    updateField("gradientFrom", themeColors.gradientFrom);
                    updateField("gradientTo", themeColors.gradientTo);
                    updateField("textColor", themeColors.textColor);
                  }}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Primary">Primary</option>
                  <option value="Secondary">Secondary</option>
                  <option value="Info">Info</option>
                  <option value="Success">Success</option>
                  <option value="Danger">Danger</option>
                  <option value="Warning">Warning</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Size
                </label>
                <select
                  value={editedField.size || "Medium"}
                  onChange={(e) => {
                    const newSize = e.target.value;
                    updateField("size", newSize);
                    updateField("padding", buttonSizePadding[newSize]);
                  }}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="blockButton"
                  checked={editedField.blockButton || false}
                  onChange={(e) => updateField("blockButton", e.target.checked)}
                  className="mr-2 text-blue-500 focus:ring-blue-500"
                />
                <label
                  htmlFor="blockButton"
                  className="text-sm font-medium text-[#000]"
                >
                  Block Button
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Background Type
                </label>
                <select
                  value={editedField.backgroundType || "solid"}
                  onChange={(e) =>
                    updateField("backgroundType", e.target.value)
                  }
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="solid">Solid</option>
                  <option value="gradient">Gradient</option>
                </select>
              </div>

              {editedField.backgroundType !== "gradient" && (
                <div>
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Background Color
                  </label>
                  <input
                    type="color"
                    value={editedField.backgroundColor || "#2563eb"}
                    onChange={(e) =>
                      updateField("backgroundColor", e.target.value)
                    }
                    className="w-full h-10 rounded-lg bg-white/10 border border-white/20"
                  />
                </div>
              )}

              {editedField.backgroundType === "gradient" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-[#000] mb-2">
                      Gradient From Color
                    </label>
                    <input
                      type="color"
                      value={editedField.gradientFrom || "#2563eb"}
                      onChange={(e) =>
                        updateField("gradientFrom", e.target.value)
                      }
                      className="w-full h-10 rounded-lg bg-white/10 border border-white/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#000] mb-2">
                      Gradient To Color
                    </label>
                    <input
                      type="color"
                      value={editedField.gradientTo || "#7c3aed"}
                      onChange={(e) =>
                        updateField("gradientTo", e.target.value)
                      }
                      className="w-full h-10 rounded-lg bg-white/10 border border-white/20"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Text Color
                </label>
                <input
                  type="color"
                  value={editedField.textColor || "#ffffff"}
                  onChange={(e) => updateField("textColor", e.target.value)}
                  className="w-full h-10 rounded-lg bg-white/10 border border-white/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Left Icon (e.g., fa fa-icon)
                </label>
                <input
                  type="text"
                  value={editedField.leftIcon || ""}
                  onChange={(e) => updateField("leftIcon", e.target.value)}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter icon classes"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Right Icon (e.g., fa fa-icon)
                </label>
                <input
                  type="text"
                  value={editedField.rightIcon || ""}
                  onChange={(e) => updateField("rightIcon", e.target.value)}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter icon classes"
                />
              </div>
            </>
          )}

          {/* Placeholder - For text, textarea, email, phone, password, website, date, tags, number */}
          {[
            "text",
            "textarea",
            "email",
            "phone",
            "password",
            "website",
            "tags",
            "number",
          ].includes(editedField.type) && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Placeholder
              </label>
              <input
                type="text"
                value={editedField.placeholder || ""}
                onChange={(e) => updateField("placeholder", e.target.value)}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Label Position */}
          {[
            "number",
            "range",
            "select",
            "text",
            "email",
            "password",
            "tags",
            "phone",
            "textarea",
            "rating",
            "date",
            "website",
            "file",
          ].includes(editedField.type) && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Label Position
              </label>
              <select
                value={editedField.labelPosition || "Top"}
                onChange={(e) => updateField("labelPosition", e.target.value)}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              >
                <option value="Top">Top</option>
                <option value="Left">Left</option>
                <option value="Right">Right</option>
                <option value="Bottom">Bottom</option>
              </select>
            </div>
          )}

          {/* Text Area Type - For textarea */}
          {editedField.type === "textarea" && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Text Area Type
              </label>
              <select
                value={editedField.editorType || "textarea"}
                onChange={(e) => updateField("editorType", e.target.value)}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              >
                <option value="textarea">Plain Textarea</option>
                <option value="editor">Rich Text Editor</option>
              </select>
            </div>
          )}

          {/* Text - For headerText, label, paragraph */}
          {["paragraph"].includes(editedField.type) && (
            <Fragment>
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Text Editor
                </label>
                <div className="w-full border border-[#000]/20 rounded-lg bg-white/10 p-2">
                  {(() => {
                    const [editorState, setEditorState] = useState(() => {
                      const contentState = ContentState.createFromText(
                        editedField.textEditor || editedField.text || ""
                      );
                      return EditorState.createWithContent(contentState);
                    });

                    const onEditorStateChange = (editorState) => {
                      setEditorState(editorState);
                      const html = draftToHtml(
                        convertToRaw(editorState.getCurrentContent())
                      );
                      updateField("textEditor", html);
                      updateField(
                        "text",
                        editorState.getCurrentContent().getPlainText("\u0001")
                      );
                    };

                    return (
                      <Editor
                        editorState={editorState}
                        toolbarClassName="toolbarClassName"
                        wrapperClassName="wrapperClassName"
                        editorClassName="editorClassName"
                        onEditorStateChange={onEditorStateChange}
                        mention={{
                          separator: " ",
                          trigger: "@",
                          suggestions: [
                            { text: "APPLE", value: "apple", url: "apple" },
                            { text: "BANANA", value: "banana", url: "banana" },
                            { text: "CHERRY", value: "cherry", url: "cherry" },
                            { text: "DURIAN", value: "durian", url: "durian" },
                            {
                              text: "EGGFRUIT",
                              value: "eggfruit",
                              url: "eggfruit",
                            },
                            { text: "FIG", value: "fig", url: "fig" },
                            {
                              text: "GRAPEFRUIT",
                              value: "grapefruit",
                              url: "grapefruit",
                            },
                            {
                              text: "HONEYDEW",
                              value: "honeydew",
                              url: "honeydew",
                            },
                            { text: "MELON", value: "melon", url: "melon" },
                            { text: "ORANGE", value: "orange", url: "orange" },
                            { text: "PEAR", value: "pear", url: "pear" },
                          ],
                        }}
                      />
                    );
                  })()}
                </div>
              </div>
            </Fragment>
          )}

          {/* Options - For select, radio, checkbox */}
          {["select", "radio", "checkbox"].includes(editedField.type) && (
            <Fragment>
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-[#000]">
                  Options (add or remove items)
                </label>
                <div className="w-full rounded-xl bg-white shadow-sm border border-gray-200 p-4">
                  {(() => {
                    const initialOptions = Array.isArray(editedField.options)
                      ? editedField.options
                      : [];
                    const [options, setOptions] = useState(initialOptions);
                    const [newOption, setNewOption] = useState("");
                    const [newValue, setNewValue] = useState("");
                    const [error, setError] = useState(null);

                    useEffect(() => {
                      updateOptions(
                        options.map((opt) => ({
                          label: opt.label,
                          value: opt.value || opt.label,
                        }))
                      );
                    }, [options]);

                    const handleAddOption = () => {
                      if (!newOption.trim()) {
                        setError("Option label cannot be empty");
                        return;
                      }

                      const isDuplicateLabel = options.some(
                        (opt) =>
                          opt.label.toLowerCase() ===
                          newOption.trim().toLowerCase()
                      );
                      const isDuplicateValue = options.some(
                        (opt) =>
                          opt.value.toLowerCase() ===
                          (newValue.trim() || newOption.trim()).toLowerCase()
                      );

                      if (isDuplicateLabel) {
                        setError("This option label already exists!");
                        return;
                      }
                      if (isDuplicateValue) {
                        setError("This option value already exists!");
                        return;
                      }

                      setOptions([
                        ...options,
                        {
                          label: newOption.trim(),
                          value: newValue.trim() || newOption.trim(),
                        },
                      ]);
                      setNewOption("");
                      setNewValue("");
                      setError(null);
                    };

                    const handleDeleteOption = (index) => {
                      setOptions(options.filter((_, i) => i !== index));
                      setError(null);
                    };

                    const handleEditOption = (index, field, value) => {
                      if (!value.trim()) {
                        setError("Option label or value cannot be empty");
                        return;
                      }

                      const otherOptions = options.filter(
                        (_, i) => i !== index
                      );
                      const isDuplicateLabel =
                        field === "label" &&
                        otherOptions.some(
                          (opt) =>
                            opt.label.toLowerCase() ===
                            value.trim().toLowerCase()
                        );
                      const isDuplicateValue =
                        field === "value" &&
                        otherOptions.some(
                          (opt) =>
                            opt.value.toLowerCase() ===
                            value.trim().toLowerCase()
                        );

                      if (isDuplicateLabel) {
                        setError("This option label already exists!");
                        return;
                      }
                      if (isDuplicateValue) {
                        setError("This option value already exists!");
                        return;
                      }

                      const newOptions = [...options];
                      newOptions[index] = {
                        ...newOptions[index],
                        [field]: value,
                      };
                      setOptions(newOptions);
                      setError(null);
                    };

                    return (
                      <>
                        <div className="flex gap-2 mb-3">
                          <input
                            type="text"
                            value={newOption}
                            onChange={(e) => {
                              setNewOption(e.target.value);
                              setError(null);
                            }}
                            placeholder="Add new option"
                            className="w-1/2 p-2 text-[14px] rounded-lg bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-blue-500"
                          />
                          <input
                            type="text"
                            value={newValue}
                            onChange={(e) => {
                              setNewValue(e.target.value);
                              setError(null);
                            }}
                            placeholder="Add value (optional)"
                            className="w-1/2 p-2 text-[14px] rounded-lg bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-blue-500"
                          />
                          <button
                            type="button"
                            onClick={handleAddOption}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                          >
                            Add
                          </button>
                        </div>
                        {error && (
                          <p className="text-red-500 text-sm mb-2">{error}</p>
                        )}
                        <ul className="list-none pl-0 mt-3 space-y-2">
                          {options.map((option, index) => (
                            <li
                              key={index}
                              className="flex items-center gap-2 group"
                            >
                              <input
                                type="text"
                                value={option.label}
                                onChange={(e) =>
                                  handleEditOption(
                                    index,
                                    "label",
                                    e.target.value
                                  )
                                }
                                className="w-1/2 p-2 text-[14px] rounded-lg bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-blue-500"
                              />
                              <input
                                type="text"
                                value={option.value}
                                onChange={(e) =>
                                  handleEditOption(
                                    index,
                                    "value",
                                    e.target.value
                                  )
                                }
                                className="w-1/2 p-2 text-[14px] rounded-lg bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-blue-500"
                              />
                              <button
                                onClick={() => handleDeleteOption(index)}
                                className="p-1 text-gray-400 hover:text-red-500 opacity-[0] group-hover:opacity-100"
                              >
                                <svg
                                  className="w-5 h-5"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                  />
                                </svg>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </>
                    );
                  })()}
                </div>
              </div>
            </Fragment>
          )}
          {/* Tags - For tags */}
          {editedField.type === "tags" && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Default Tags (one per line)*
              </label>
              <textarea
                value={editedField.tags?.join("\n") || ""}
                onChange={(e) => {
                  const newTags = e.target.value
                    .split("\n")
                    .map((tag) => tag.trim())
                    .filter((tag) => tag.length > 0);
                  const uniqueTags = [...new Set(newTags)];
                  if (uniqueTags.length !== newTags.length) {
                    alert("Duplicate tags removed!");
                  }
                  updateTags(uniqueTags);
                }}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                rows="3"
                placeholder="Enter one tag per line..."
              />
              {editedField.tags && editedField.tags.length > 0 && (
                <div className="mt-2 text-sm text-gray-600">
                  Current Tags: {editedField.tags.join(", ")}
                </div>
              )}
            </div>
          )}

          {/* Max Length - For text, password */}
          {["text", "password"].includes(editedField.type) && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Max Length
              </label>
              <input
                type="number"
                value={editedField.maxLength || 100}
                onChange={(e) =>
                  updateField("maxLength", parseInt(e.target.value))
                }
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Rows - For textarea */}
          {editedField.type === "textarea" && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Rows
              </label>
              <input
                type="number"
                value={editedField.rows || 4}
                onChange={(e) => updateField("rows", parseInt(e.target.value))}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Min and Max - For number, phone, range */}
          {["number", "phone", "range"].includes(editedField.type) && (
            <>
              {editedField.type === "phone" && (
                <div>
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Input Masking
                  </label>
                  <input
                    type="text"
                    value={editedField.inputMask || ""}
                    onChange={(e) => updateField("inputMask", e.target.value)}
                    className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter mask (e.g., (999) 999-9999)"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Minimum Value
                </label>
                <input
                  type="number"
                  value={editedField.min || 0}
                  onChange={(e) => updateField("min", parseInt(e.target.value))}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Maximum Value
                </label>
                <input
                  type="number"
                  value={editedField.max || 100}
                  onChange={(e) => updateField("max", parseInt(e.target.value))}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          )}

          {/* Step - For range */}
          {editedField.type === "range" && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Step
              </label>
              <input
                type="number"
                value={editedField.step || 1}
                onChange={(e) => updateField("step", parseInt(e.target.value))}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
          {["date"].includes(editedField.type) && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Placeholder
              </label>
              <input
                type="text"
                value={editedField.placeholder || ""}
                onChange={(e) => updateField("placeholder", e.target.value)}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
          {/* Date/Time Type and Format - For date */}
          {editedField.type === "date" && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Date/Time Type
              </label>
              <select
                value={editedField.dateTimeType || "date"}
                onChange={(e) => {
                  const newType = e.target.value;
                  // Define default formats and corresponding placeholders
                  const formatMap = {
                    date: { format: "MM/dd/yyyy", placeholder: "MM/DD/YYYY" },
                    time: { format: "HH:mm", placeholder: "HH:MM" },
                    "datetime-local": {
                      format: "MM/dd/yyyy HH:mm",
                      placeholder: "MM/DD/YYYY HH:MM",
                    },
                  };
                  const { format, placeholder } = formatMap[newType];

                  // Update dateTimeType, dateFormat, and placeholder
                  updateField("dateTimeType", newType);
                  updateField("dateFormat", format);
                  updateField("placeholder", placeholder);
                }}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              >
                <option value="date">Date Only</option>
                <option value="time">Time Only</option>
                <option value="datetime-local">Date and Time</option>
              </select>

              <div>
                <label className="block text-sm font-medium text-[#000] mt-4 mb-2">
                  {editedField.dateTimeType === "time"
                    ? "Time Format (e.g., HH:mm)"
                    : editedField.dateTimeType === "datetime-local"
                    ? "Date and Time Format (e.g., MM/DD/YYYY HH:mm)"
                    : "Date Format (e.g., MM/DD/YYYY)"}
                </label>
                <input
                  type="text"
                  value={
                    editedField.dateFormat ||
                    (editedField.dateTimeType === "time"
                      ? "HH:mm"
                      : editedField.dateTimeType === "datetime-local"
                      ? "MM/dd/yyyy HH:mm"
                      : "MM/dd/yyyy")
                  }
                  onChange={(e) => {
                    const newFormat = e.target.value;
                    // Update placeholder to match the new format
                    updateField("dateFormat", newFormat);
                    updateField("placeholder", newFormat); // Sync placeholder with format
                  }}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                  placeholder={
                    editedField.dateTimeType === "time"
                      ? "Enter time format (e.g., HH:mm)"
                      : editedField.dateTimeType === "datetime-local"
                      ? "Enter date and time format (e.g., MM/DD/YYYY HH:mm)"
                      : "Enter date format (e.g., MM/DD/YYYY)"
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#000] mt-4 mb-2">
                  Placeholder
                </label>
                <input
                  type="text"
                  value={editedField.placeholder || ""}
                  onChange={(e) => updateField("placeholder", e.target.value)}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                  placeholder={
                    editedField.dateTimeType === "time"
                      ? "HH:MM"
                      : editedField.dateTimeType === "datetime-local"
                      ? "MM/DD/YYYY HH:MM"
                      : "MM/DD/YYYY"
                  }
                />
              </div>
            </div>
          )}

          {/* Maximum Rating - For rating */}
          {editedField.type === "rating" && (
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Maximum Rating
              </label>
              <input
                type="number"
                value={editedField.max || 5}
                onChange={(e) => updateField("max", parseInt(e.target.value))}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Width and Height - For signature */}
          {editedField.type === "signature" && (
            <>
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Width (px)
                </label>
                <input
                  type="number"
                  value={editedField.width || 300}
                  onChange={(e) =>
                    updateField("width", parseInt(e.target.value))
                  }
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Height (px)
                </label>
                <input
                  type="number"
                  value={editedField.height || 150}
                  onChange={(e) =>
                    updateField("height", parseInt(e.target.value))
                  }
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          )}

          {/* Accept and Image Size Range - For file */}
          {editedField.type === "file" && (
            <>
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Accepted File Types (e.g., image/*)
                </label>
                <input
                  type="text"
                  value={editedField.accept || "*/*"}
                  onChange={(e) => updateField("accept", e.target.value)}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Minimum Image Size (e.g., 0KB)
                </label>
                <input
                  type="text"
                  value={editedField.minImageSize || "0"} // Default 0KB
                  onChange={(e) => updateField("minImageSize", e.target.value)}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 0 (0KB)"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Maximum Image Size (e.g., 1024KB = 1MB)
                </label>
                <input
                  type="text"
                  value={editedField.maxImageSize || ""} // Default 1MB
                  onChange={(e) => updateField("maxImageSize", e.target.value)}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 1024 (1MB)"
                  min="0"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="multiple"
                  checked={editedField.multiple || false}
                  onChange={(e) => updateField("multiple", e.target.checked)}
                  className="mr-2 text-blue-500 focus:ring-blue-500"
                />
                <label
                  htmlFor="multiple"
                  className="text-sm font-medium text-[#000]"
                >
                  Multiple
                </label>
              </div>
            </>
          )}

          {/* Styling Properties */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#000]">Styling</h4>
            {hasFontStyles && (
              <>
                <div>
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Font Size (e.g., 16px, 1rem)
                  </label>
                  <input
                    type="text"
                    value={editedField.fontSize || "16px"}
                    onChange={(e) => updateField("fontSize", e.target.value)}
                    className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 16px or 1rem"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Font Weight
                  </label>
                  <select
                    value={editedField.fontWeight || "400"}
                    onChange={(e) => updateField("fontWeight", e.target.value)}
                    className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="100">100 (Thin)</option>
                    <option value="200">200 (Extra Light)</option>
                    <option value="300">300 (Light)</option>
                    <option value="400">400 (Normal)</option>
                    <option value="500">500 (Medium)</option>
                    <option value="600">600 (Semi Bold)</option>
                    <option value="700">700 (Bold)</option>
                    <option value="800">800 (Extra Bold)</option>
                    <option value="900">900 (Black)</option>
                  </select>
                </div>
              </>
            )}
            <div>
              <label className="block text-sm font-medium text-[#000] mb-2">
                Margin (e.g., 8px, 1rem)
              </label>
              <input
                type="text"
                value={editedField.margin}
                onChange={(e) => updateField("margin", e.target.value)}
                className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 8px or 1rem"
              />
            </div>
            {hasPadding && (
              <div>
                <label className="block text-sm font-medium text-[#000] mb-2">
                  Padding (e.g., 8px, 1rem)
                </label>
                <input
                  type="text"
                  value={
                    editedField.padding ||
                    (editedField.type === "customButton"
                      ? buttonSizePadding[editedField.size || "Medium"]
                      : "")
                  }
                  onChange={(e) => updateField("padding", e.target.value)}
                  className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 8px or 1rem"
                />
              </div>
            )}
          </div>

          {/* Required and Error Message */}
          {![
            "lineBreak",
            "headerText",
            "label",
            "paragraph",
            "customButton",
            "twoColumns",
            "threeColumns",
            "fourColumns",
            "fiveColumns",
            "sixColumns",
          ].includes(editedField.type) && (
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="required"
                  checked={editedField.required || false}
                  onChange={(e) => updateField("required", e.target.checked)}
                  className="mr-2 text-blue-500 focus:ring-blue-500"
                />
                <label
                  htmlFor="required"
                  className="text-sm font-medium text-[#000]"
                >
                  Required
                </label>
              </div>
              {editedField.required && (
                <div>
                  <label className="block text-sm font-medium text-[#000] mb-2">
                    Error Message
                  </label>
                  <input
                    type="text"
                    value={editedField.errorMessage || "This field is required"}
                    onChange={(e) =>
                      updateField("errorMessage", e.target.value)
                    }
                    className="w-full p-2 text-[14px] rounded-lg bg-white/10 text-[#000] border border-[#000]/20 focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter error message"
                  />
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end space-x-3 mt-8">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 bg-white/10 text-[#000] rounded-lg hover:bg-white/20 transition-colors border border-white/20"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpdate}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
