import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { PostAlertSettings } from "../../../../../Redux/Thunks/Admin/AIWorkFlowAgentThunks";
import { CreditsAlertSettingsschema } from "../../../../../FormsValidations/Validations";

export default function CreditsAlertSettings({ data, CreditsInfo }) {
  const [hasChanges, setHasChanges] = useState(false);
  const [initialValues, setInitialValues] = useState(null);

  const defaultValues = {
    AlertEmail: data?.AlertEmail || "",
    CriticalAlert: data?.CriticalAlert || false,
    CustomAlert: data?.CustomAlert || false,
    AlertThreshold: data?.AlertThreshold || "",
  };
  console.log(defaultValues);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(CreditsAlertSettingsschema),
    defaultValues: {
      AlertEmail: data?.AlertEmail || "",
      CriticalAlert: data?.CriticalAlert || false,
      CustomAlert: data?.CustomAlert || false,
      AlertThreshold: data?.AlertThreshold || "",
    },
  });

  const dispatch = useDispatch();

  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.["alert-settings"]
  );
  const apiErrors = useSelector((state) => state?.apiStatus?.error);

  // Watch all form values
  const watchedValues = watch();

  useEffect(() => {
    if (data) {
      reset({
        AlertEmail: data.AlertEmail || "",
        CriticalAlert: data.CriticalAlert || false,
        CustomAlert: data.CustomAlert || false,
        AlertThreshold: data.AlertThreshold || "",
      });
      setInitialValues({
        AlertEmail: data.AlertEmail || "",
        CriticalAlert: data.CriticalAlert || false,
        CustomAlert: data.CustomAlert || false,
        AlertThreshold: data.AlertThreshold || "",
      });
    }
  }, [data, reset]);

  // Set initial values after component mounts
  useEffect(() => {
    if (!initialValues) {
      setInitialValues(defaultValues);
    }
  }, []);

  // Check for changes whenever form values change
  useEffect(() => {
    if (initialValues) {
      const hasFormChanges = Object.keys(initialValues).some((key) => {
        const currentValue = watchedValues[key];
        const initialValue = initialValues[key];

        // Handle different data types
        if (
          typeof currentValue === "boolean" &&
          typeof initialValue === "boolean"
        ) {
          return currentValue !== initialValue;
        }

        // Handle numbers (convert empty string to null for comparison)
        if (key === "AlertThreshold") {
          const currentNum = currentValue === "" ? null : Number(currentValue);
          const initialNum = initialValue === "" ? null : Number(initialValue);
          return currentNum !== initialNum;
        }

        // Handle strings
        return (
          String(currentValue || "").trim() !==
          String(initialValue || "").trim()
        );
      });

      setHasChanges(hasFormChanges);
    }
  }, [watchedValues, initialValues]);

  // Watch the toggle values
  const criticalAlert = watch("CriticalAlert");
  const customAlert = watch("CustomAlert");

  const handleToggle = (fieldName) => {
    const currentValue = watch(fieldName);
    setValue(fieldName, !currentValue);
  };

  const onSubmit = async (formData) => {
    console.log("Form Data:", formData);
    const updateData = {
      ...formData,

      AlertThreshold: formData.CustomAlert ? formData.AlertThreshold : 0,
    };
    await dispatch(
      PostAlertSettings({ data: updateData, buttonKey: "alert-settings" })
    ).unwrap();
    CreditsInfo();
    // Update initial values after successful submission
    setInitialValues(formData);
    setHasChanges(false);
  };

  // Reset form to initial values
  const handleReset = () => {
    reset(initialValues);
    setHasChanges(false);
  };

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors]);

  // Check if button should be disabled
  const isButtonDisabled =
    !hasChanges || btnLoader || Object.keys(errors).length > 0;

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="col-span-1">
          <h4 className="text-xl font-semibold text-theme-red mb-2">
            Credits Alert Settings
          </h4>
          <div className="flex flex-col gap-3">
            {/* Alert Email Field */}
            <div className="rounded-md">
              <label className="block text-sm font-medium text-gray-700">
                Alert recipients
              </label>
              {console.log(watch("AlertEmail"))}
              <input
                {...register("AlertEmail")}
                className={`${
                  errors.AlertEmail ? "is-invalid" : ""
                } p-2 w-full form-control rounded-lg`}
                placeholder="johndoe@iptek.com"
                type="text"
              />
              {errors.AlertEmail && (
                <p className="invalid-feedback block">
                  {errors.AlertEmail.message}
                </p>
              )}
            </div>

            {/* Alert Settings Container */}
            <div className="bg-gray-50 rounded-md">
              {/* Critical Alert Section */}
              <div className="p-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Critical Alert
                    </label>
                    <p className="text-xs text-gray-600">
                      Enable alerts when credits reach zero
                    </p>
                  </div>

                  <div className="form-check flex items-center gap-2 form-switch">
                    <input
                      className="form-check-input m-0 !w-[40px] !h-[20px]"
                      type="checkbox"
                      {...register("CriticalAlert")}
                      id="criticalAlertToggle"
                      checked={criticalAlert}
                      onChange={() => handleToggle("CriticalAlert")}
                    />
                    <label htmlFor="criticalAlertToggle" className="text-sm">
                      {criticalAlert ? "Enable" : "Disable"}
                    </label>
                  </div>
                </div>
                {errors.CriticalAlert && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.CriticalAlert.message}
                  </p>
                )}
              </div>

              <hr />

              {/* Custom Alert Section */}
              <div className="p-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Custom Alert
                    </label>
                    <p className="text-xs text-gray-600">
                      Set your own threshold for early warning notifications
                    </p>
                  </div>

                  <div className="form-check flex items-center gap-2 form-switch">
                    <input
                      className="form-check-input m-0 !w-[40px] !h-[20px]"
                      type="checkbox"
                      {...register("CustomAlert")}
                      id="customAlertToggle"
                      checked={customAlert}
                      onChange={() => handleToggle("CustomAlert")}
                    />
                    <label htmlFor="customAlertToggle" className="text-sm">
                      {customAlert ? "Enable" : "Disable"}
                    </label>
                  </div>
                </div>
                {errors.CustomAlert && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.CustomAlert.message}
                  </p>
                )}
              </div>
            </div>

            {/* Alert Threshold Field */}
            {customAlert && (
              <div
                className={`transition-opacity duration-200 ${
                  !customAlert ? "opacity-50" : ""
                }`}
              >
                <label className="block text-sm font-medium text-gray-700">
                  Alert threshold
                </label>
                <div className="grid grid-cols-5 gap-2 items-center mt-1">
                  <input
                    type="number"
                    {...register("AlertThreshold")}
                    className={`${
                      errors.AlertThreshold ? "is-invalid" : ""
                    } form-control col-span-1 form-control-sm block w-full border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                    disabled={!customAlert}
                    min="1"
                    max="10000"
                    step="0.01" 
                  />
                  <p className="text-xs text-gray-600 col-span-4">
                    Credits remaining
                  </p>
                </div>
                {errors.AlertThreshold && (
                  <p className="invalid-feedback block">
                    {errors.AlertThreshold.message}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between mt-6">
          {/* Reset Button - only show if there are changes */}
          {/* {hasChanges && (
            <button
              type="button"
              onClick={handleReset}
              className="btn border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors"
              disabled={btnLoader}
            >
              Reset
            </button>
          )} */}

          <div
            className={`flex gap-2 ml-auto ${
              isButtonDisabled ? "cursor-not-allowed" : ""
            }`}
            {...(isButtonDisabled &&
              !btnLoader && {
                "data-tooltip": !hasChanges
                  ? "No changes to save"
                  : Object.keys(errors).length > 0
                  ? "Please fix validation errors"
                  : "",
              })}
          >
            {/* Save Button */}
            <button
              type="submit"
              className={`btn !bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors `}
              disabled={isButtonDisabled}
            >
              {btnLoader ? (
                <div className="flex items-center gap-2">
                  <div
                    className="spinner-border h-[15px] w-[15px] text-light"
                    role="status"
                  >
                    <span className="sr-only">Loading...</span>
                  </div>
                  Save
                </div>
              ) : (
                <>
                  <i className="fa fa-save mr-1"></i> Save
                </>
              )}
            </button>
          </div>
        </div>

        {/* Status indicator */}
        {/* {hasChanges && (
          <div className="mt-2 text-xs text-orange-600 flex items-center gap-1">
            <i className="fa fa-exclamation-triangle"></i>
            You have unsaved changes
          </div>
        )} */}
      </form>
    </>
  );
}
