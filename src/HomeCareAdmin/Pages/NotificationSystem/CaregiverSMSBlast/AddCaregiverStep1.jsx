import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useMultiStepFormContext } from "../../../../Utility/NextPrevPage/NextPrevPage";
import {
  categoryDropdown,
  SmsBlastLanguage,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useDispatch, useSelector } from "react-redux";
import { FormContext } from "./Context/FormContext";
import { useFormContext } from "react-hook-form";
import Select from "react-select";
import ShortCodes from "./ShortCodes";
import debounce from "lodash.debounce";

export default function AddCaregiverStep1({ errors, formMethods }) {
  const { next } = useMultiStepFormContext();
  const { register, trigger } = formMethods;
  const { formData, updateFormData } = useContext(FormContext);
  const [translatedMessage, setTranslatedMessage] = useState("");
  const dispatch = useDispatch();
  const { setValue } = useFormContext();
  const error = useSelector((state) => state?.notification?.error);

  const SmsBlastDatalanguage = useSelector(
    (state) => state?.notification?.SmsB_last_Language
  );
  const SmsBlastDatalanguageLoading = useSelector(
    (state) => state?.notification?.loading?.SmsBlastLanguage
  );
  const CategoryDropdownData = useSelector(
    (state) => state?.notification?.category_Dropdown
  );
  const categoryLoading = useSelector(
    (state) => state?.notification?.loading?.categoryDropdown
  );
  const textareaRef = useRef(null);

  const SmsBlastDatalanguageFunc = async () => {
    if (SmsBlastDatalanguage && SmsBlastDatalanguage.length > 0) {
      return;
    }
    if (SmsBlastDatalanguageLoading) {
      return;
    }
    if (error) {
      return;
    }
    await dispatch(SmsBlastLanguage());
  };

  useEffect(() => {
    SmsBlastDatalanguageFunc();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "sendCaregiverLanguage") {
      updateFormData({ sendCaregiverLanguage: value });
      if (value === "true") {
        updateFormData({
          MessageTranslated: "",
          Language: "",
        });
        setTranslatedMessage("");
        setValue("MessageTranslated", "");
        setValue("Language", "");
      }
      return;
    }
    updateFormData({
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleNext = async () => {
    const isValid = await trigger(["BlastName", "BlastMessage", "CategoryId"]);
    if (isValid) {
      next();
    }
  };

  const translateText = async (text, targetLanguage) => {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLanguage}&dt=t&q=${encodeURIComponent(
      text
    )}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      return data[0];
    } catch (error) {
      console.error("Error translating:", error);
      return "";
    }
  };

  // 🧠 Debounced handler using useCallback
  const debouncedTranslate = useCallback(
    debounce(async (message, language) => {
      if (!message || !language) {
        updateFormData({ MessageTranslated: "" });
        setTranslatedMessage("");
        setValue("MessageTranslated", "");
        return;
      }

      try {
        const translatedArray = await translateText(
          message
            .replace(/#FirstName#/g, "%%FNAME%%")
            .replace(/#LastName#/g, "%%LNAME%%"),
          language
        );
        if (!Array.isArray(translatedArray)) {
          throw new Error("Invalid translation response");
        }
        let translatedText = translatedArray
          .filter((item) => Array.isArray(item) && item[0])
          .map((item) => item[0])
          .join("");

        translatedText = translatedText
          .replace(
            /[%٪]{2}\s*(?:fname|פנאַמע|FNAME)\s*[%٪]{2}/gi,
            "#FirstName#"
          )
          .replace(/[%٪]{2}\s*(?:lname|LNAME)\s*[%٪]{2}/gi, "#LastName#");

        updateFormData({ MessageTranslated: translatedText });
        setTranslatedMessage(translatedText);
        setValue("MessageTranslated", translatedText);
      } catch (error) {
        console.error("Translation error:", error);
        updateFormData({ MessageTranslated: "" });
        setTranslatedMessage("");
        setValue("MessageTranslated", "");
      }
    }, 500),
    [] // memoize only once
  );

  useEffect(() => {
    if (formData.sendCaregiverLanguage === "true") return;

    const message = formData?.BlastMessage?.trim();
    const language = formData?.Language;

    debouncedTranslate(message, language);
  }, [
    formData.BlastMessage,
    formData.Language,
    formData.sendCaregiverLanguage,
  ]);

  const categoryOptions = CategoryDropdownData?.map((item) => ({
    value: item.Id,
    label: item.Category,
  }));

  const handleShortcodeInsert = (shortcode) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const startPos = textarea.selectionStart;
    const endPos = textarea.selectionEnd;
    const currentValue = formData.BlastMessage || "";
    const newValue =
      currentValue.substring(0, startPos) +
      shortcode +
      currentValue.substring(endPos);
    updateFormData({ BlastMessage: newValue });
    setValue("BlastMessage", newValue, { shouldValidate: true });
    requestAnimationFrame(() => {
      if (textarea) {
        textarea.focus();
        setTimeout(() => {
          textarea.setSelectionRange(
            startPos + shortcode.length,
            startPos + shortcode.length
          );
          trigger("BlastMessage");
        }, 50);
      }
    });
  };

  return (
    <>
      <fieldset>
        <div className="form-card">
          <div className="add-caregiver-step-number">
            <div className="row">
              <div className="col-7">
                <h2 className="fs-title mb-0 text-white">
                  General Information
                </h2>
              </div>
              <div className="col-5">
                <h2 className="steps text-white mb-0">Step 1 - 3</h2>
              </div>
            </div>
          </div>
          <div className="general-text-box">
            <div className="row align-items-start">
              <div className="col-4">
                <label className="form-label mb-0 text-dark">
                  Blast Name<span className="text-red-500">*</span>
                </label>
                <input
                  name="BlastName"
                  {...register("BlastName")}
                  type="text"
                  className={`form-control form-control-sm w-100 w-100 ${
                    errors.BlastName ? "is-invalid" : ""
                  }`}
                  value={formData.BlastName}
                  onChange={handleChange}
                />
                {errors.BlastName && (
                  <div className="invalid-feedback">
                    {errors.BlastName.message}
                  </div>
                )}
              </div>
              <div className="col-3">
                <label className="form-label mb-0 text-dark">
                  Category<span className="text-red-500">*</span>
                </label>
                <Select
                  options={categoryOptions}
                  onMenuOpen={() => dispatch(categoryDropdown())}
                  name="CategoryId"
                  classNamePrefix="react-select"
                  className={`form-control p-0 ${
                    errors.CategoryId ? "is-invalid" : ""
                  }`}
                  value={
                    categoryOptions?.find(
                      (opt) => opt.value === formData.CategoryId
                    ) || null
                  }
                  onChange={(selectedOption) => {
                    updateFormData({
                      CategoryId: selectedOption?.value || "",
                      CategoryName: selectedOption?.label || "",
                    });
                    setValue("CategoryId", selectedOption?.value || "", {
                      shouldValidate: true,
                    });
                  }}
                  isClearable
                  isLoading={categoryLoading}
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      border: "none",
                      boxShadow: "none",
                      minHeight: "25px",
                    }),
                  }}
                />

                {errors.CategoryId && (
                  <div className="invalid-feedback">
                    {errors.CategoryId.message}
                  </div>
                )}
              </div>
            </div>
            <div className="mb-0 mt-3">
              <div className="row align-items-end">
                <div className="col-3">
                  <label className="form-label mb-0 text-dark">
                    Blast Message<span className="text-red-500">*</span>
                  </label>
                </div>
                <div className="col-9">
                  <div className="row d-flex justify-content-end">
                    <div className="col-auto">
                      <button
                        type="button"
                        className="btn btn-success btn-success-new text-white ft-13 btn-padding"
                        data-bs-toggle="modal"
                        data-bs-target="#addShortcode"
                      >
                        Shortcodes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <textarea
                rows={5}
                {...register("BlastMessage")}
                ref={(e) => {
                  textareaRef.current = e;
                  register("BlastMessage").ref(e);
                }}
                name="BlastMessage"
                className={`form-control mt-1 px-2 ${
                  errors.BlastMessage ? "is-invalid" : ""
                }`}
                value={formData.BlastMessage}
                onChange={(e) => {
                  handleChange(e);
                  register("BlastMessage").onChange(e);
                }}
              />
              {errors.BlastMessage && (
                <div className="invalid-feedback">
                  {errors.BlastMessage.message}
                </div>
              )}
              {formData.MessageTranslated && (
                <div className="mt-3">
                  <input
                    type="hidden"
                    {...register("MessageTranslated")}
                    name="MessageTranslated"
                    className="form-control"
                    value={formData.MessageTranslated}
                    readOnly
                  />
                </div>
              )}
            </div>
            <div className="row mt-3 align-items-start">
              <div className="col-auto select2-new">
                <label className="form-label mb-0 text-dark w-100">
                  Select language
                </label>
                <select
                  className={`form-select form-select-sm`}
                  onChange={(e) => {
                    const value = e.target.value;
                    updateFormData({ Language: value });
                    setTranslatedMessage("");
                    setValue("MessageTranslated", "");
                  }}
                  name="Language"
                  value={formData.Language}
                  disabled={formData.sendCaregiverLanguage === "true"}
                >
                  <option value="">Select...</option>
                  {Array.isArray(SmsBlastDatalanguage) &&
                    SmsBlastDatalanguage.map((lang) => (
                      <option key={lang.ShortName} value={lang.ShortName}>
                        {lang.Name}
                      </option>
                    ))}
                </select>
              </div>
              <div className="col-auto">
                <label className="form-label mb-0 text-dark w-100">
                  Secure Message
                </label>
                <div className="links-list-item form-select-new">
                  <select
                    className="form-select form-select-sm"
                    value={formData.SecureMessage}
                    name="SecureMessage"
                    onChange={(e) =>
                      updateFormData({
                        SecureMessage: e.target.value === "true",
                      })
                    }
                    size={1}
                  >
                    <option value="">Select...</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>
              </div>
              {location.pathname !=
                "/admin/notification-system/caregiver-email-blast/add" && (
                <div className="col-3">
                  <label className="form-label mb-0 text-dark w-100">
                    Message Type
                  </label>
                  <div className="form-select-new col-auto">
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                      name="MessageType"
                      value={formData.MessageType}
                      onChange={(e) =>
                        updateFormData({
                          MessageType: e.target.value === "true",
                        })
                      }
                    >
                      <option>Select...</option>
                      <option value="true">Unicode</option>
                      <option value="false">Regular</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="col-3">
                <label className="form-label mb-0 text-dark d-block">
                  Caregiver Language
                </label>
                <div
                  className="btn-group btn-group-sm"
                  role="group"
                  aria-label="Basic radio toggle button group"
                >
                  <input
                    type="radio"
                    className="btn-check"
                    name="sendCaregiverLanguage"
                    id="sendCaregiverLanguage1"
                    value="true"
                    checked={formData.sendCaregiverLanguage === "true"}
                    onChange={handleChange}
                    disabled={!!formData.Language}
                  />
                  <label
                    className="btn btn-outline-primary"
                    htmlFor="sendCaregiverLanguage1"
                  >
                    Yes
                  </label>
                  <input
                    type="radio"
                    className="btn-check"
                    name="sendCaregiverLanguage"
                    id="sendCaregiverLanguage2"
                    value="false"
                    checked={formData.sendCaregiverLanguage === "false"}
                    onChange={handleChange}
                    disabled={!!formData.Language}
                  />
                  <label
                    className="btn btn-outline-primary"
                    htmlFor="sendCaregiverLanguage2"
                  >
                    No
                  </label>
                </div>
              </div>
            </div>
            <div className="row align-items-center">
              <div className="col-3" id="securetype">
                <div className="row"></div>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          name="next"
          className="next action-button"
          value="Next"
          onClick={handleNext}
        >
          Next <i className="ri-arrow-right-line ps-2" />
        </button>
      </fieldset>
      <ShortCodes onShortcodeClick={handleShortcodeInsert} />
    </>
  );
}
