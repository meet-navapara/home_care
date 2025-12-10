import React, { useState } from "react";
import FieldComponent from "./FormBuilder/FieldComponent";
// Ensure FieldComponent is imported
const fields = JSON.parse(localStorage.getItem("formFields"));
// ReviewNotes:-P1- Remove this file
const TestFormBuilder = () => {
  const [formData, setFormData] = useState(() => {
    try {
      const savedDraft = JSON.parse(localStorage.getItem("formDraft")); 
      return savedDraft ? savedDraft : {};
    } catch (e) {
      console.error("Failed to parse formDraft:", e);
      return {};
    }
  });
  const [formDesc, setFormDesc] = useState({});
  const [validateOnSubmit, setValidateOnSubmit] = useState(0);

  const handleChange = (fieldId, value) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidateOnSubmit((prev) => prev + 1);
    
    alert("Form submitted!"); 
  };
  const isValidCSSUnit = (value) => {
    if (!value) return true; // Allow empty values to use defaults
    const regex = /^(\d*\.?\d+)(px|rem|em|%)$/;
    const multiRegex = /^((\d*\.?\d+)(px|rem|em|%)\s?){1,4}$/;
    return regex.test(value) || multiRegex.test(value.trim());
  };
  const handleFormDataChange = (fieldId, value) => {
    if (value === "saveDraft") { 
      localStorage.setItem("formDraft", JSON.stringify(formData));
      alert("Draft saved!");
    } else {
      setFormData({ ...formData, [fieldId]: value });
    }
  };

  const submitButton = fields?.find(
    (f) => f.type === "customButton" && f.action === "Submit"
  );
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
    > 
      {fields?.map((field) => {
        return (
          <div
            style={{
              margin: `${isValidCSSUnit(field.margin) ? field.margin : "8px"}`,
              padding: `${
                isValidCSSUnit(field.padding) &&
                !["headerText", "label", "paragraph", "lineBreak"].includes(
                  field.type
                )
                  ? field.padding
                  : "0"
              }`,
            }}
          >
            <FieldComponent
              key={field.id}
              field={field}
              formData={formData}
              formDesc={formDesc}
              onChange={handleFormDataChange}
              validateOnSubmit={validateOnSubmit}
              isPreview={true}
            />
          </div>
        );
      })}
    </form>
  );
};

export default TestFormBuilder;
