import React, { createContext, useState } from "react";

export const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    BlastName: "",
    BlastMessage: "",
    MessageTranslated: "",
    SecureMessage: false,
    MessageType: false,
    sendCaregiverLanguage: "false",
    CategoryId: "",
    CategoryName: "",
    Contacts: [],
    Language: "",
  });

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  return (
    <FormContext.Provider value={{ formData, updateFormData }}>
      {children}
    </FormContext.Provider>
  );
};
