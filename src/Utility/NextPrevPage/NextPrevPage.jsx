import React, { useState, createContext, useContext } from "react";

const MultiStepFormContext = createContext();

export const useMultiStepFormContext = () => {
  const context = useContext(MultiStepFormContext);
  if (!context) {
    throw new Error(
      "useMultiStepFormContext must be used within a MultiStepFormProvider"
    );
  }
  return context;
};

const useMultiStepForm = (steps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepErrors, setStepErrors] = useState({});

  const next = (validationErrors = {}) => {
    if (Object.keys(validationErrors).length > 0) {
      setStepErrors(validationErrors);
      return false;
    }
    setStepErrors({});
    setCurrentStepIndex((i) => {
      if (i >= steps.length - 1) return i;
      return i + 1;
    });
    return true;
  };

  const prev = () => {
    setStepErrors({});
    setCurrentStepIndex((i) => {
      if (i <= 0) return i;
      return i - 1;
    });
  };

  const gotoIndex = (index) => {
    if (index >= 0 && index < steps.length) {
      setStepErrors({});
      setCurrentStepIndex(index);
    }
  };

  return {
    currentStepIndex,
    step: steps[currentStepIndex],
    steps,
    isFirstStep: currentStepIndex === 0,
    isLastStep: currentStepIndex === steps.length - 1,
    next,
    prev,
    gotoIndex,
    stepErrors,
    setStepErrors,
    MultiStepFormProvider: ({ children }) => (
      <MultiStepFormContext.Provider
        value={{
          currentStepIndex,
          steps,
          isFirstStep: currentStepIndex === 0,
          isLastStep: currentStepIndex === steps.length - 1,
          next,
          prev,
          gotoIndex,
          stepErrors,
          setStepErrors,
        }}
      >
        {children}
      </MultiStepFormContext.Provider>
    ),
  };
};

export default useMultiStepForm;