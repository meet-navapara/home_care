import React, { useContext } from "react";
import { useMultiStepFormContext } from "../../../../Utility/NextPrevPage/NextPrevPage";
import { useDispatch, useSelector } from "react-redux";
import {
  ComplianceSMSCreate,
  PostBlast,
  PostBlastEmail,
  PostBlastPatient,
  TimesheetSMSCreate,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { FormContext } from "./Context/FormContext";
import { useFormContext } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import { languageMap } from "../../../../Utility/LanguageMap/LanguageMap";

export default function AddCaregiverStep3() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { formData } = useContext(FormContext);
  const { prev } = useMultiStepFormContext();
  const { handleSubmit } = useFormContext();
  const SmsBlastDatalanguage = useSelector(
    (state) => state?.notification?.SmsB_last_Language
  );
  const isEmailBlast = location.pathname.includes("/caregiver-email-blast");
  const isPatientSMSBlast = location.pathname.includes("/patient-sms-blast");
  const isComplianceSMSBlast = location.pathname.includes(
    "/compliance-sms-blast"
  );
  const isTimesheetSMSBlast = location.pathname.includes(
    "/timesheet-sms-blast"
  );
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading["add-blast"]
  );

  const handleSave = async () => {
    try {
      const location = window.location.pathname;
      const data = {
        BlastName: formData.BlastName,
        BlastMessage: formData.BlastMessage,
        SecureMessage: formData.SecureMessage,
        MessageTranslated: formData.MessageTranslated,
        ...(!isEmailBlast ? { MessageType: formData.MessageType } : ""),
        CaregiverLanguage: formData.sendCaregiverLanguage === "true",
        CategoryId: formData.CategoryId,
        Language: SmsBlastDatalanguage?.find(
          (l) => l.ShortName === formData.Language
        )?.Name,
        Contacts: formData.Contacts.map((c) => ({
          Id: Number(c.Id),
          Contact: c.Contact,
          CaregiverName: c.CaregiverName,
        })),
      };

      if (isEmailBlast) {
        await dispatch(
          PostBlastEmail({ __: null, data, buttonKey: "add-blast" })
        ).unwrap();
      } else if (isPatientSMSBlast) {
        await dispatch(
          PostBlastPatient({ data, buttonKey: "add-blast" })
        ).unwrap();
      } else if (isComplianceSMSBlast) {
        await dispatch(
          ComplianceSMSCreate({ data, buttonKey: "add-blast" })
        ).unwrap();
      } else if (isTimesheetSMSBlast) {
        await dispatch(
          TimesheetSMSCreate({ data, buttonKey: "add-blast" })
        ).unwrap();
      } else {
        await dispatch(PostBlast({ data, buttonKey: "add-blast" })).unwrap();
      }
      if (location.includes("/caregiver-email-blast")) {
        navigate("/admin/notification-system/caregiver-email-blast");
      } else if (isPatientSMSBlast) {
        navigate("/admin/notification-system/patient-sms-blast");
      } else if (isComplianceSMSBlast) {
        navigate("/admin/notification-system/compliance-sms-blast");
      } else if (isTimesheetSMSBlast) {
        navigate("/admin/notification-system/timesheet-sms-blast");
      } else {
        navigate("/admin/notification-system/caregiver-sms-blast");
      }
    } catch (error) {
      console.error("Failed to save blast:", error);
    }
  };

  const onSubmit = async (data) => {
    await handleSave();
  };

  return (
    <fieldset>
      <div className="form-card">
        <div className="add-caregiver-step-number">
          <div className="row">
            <div className="col-7">
              <h4 className="fs-title mb-0 text-white">Confirm Information</h4>
            </div>
            <div className="col-5">
              <h2 className="steps text-white mb-0">Step 3 - 3</h2>
            </div>
          </div>
        </div>
        <h4 className="mt-2 ft-w600 heading-api-title text-dark font-20">
          General Information
        </h4>
        <label className="form-label mb-0 text-dark fs-16">Blast Name</label>
        <p className="p-2">{formData.BlastName}</p>
        <hr className="mt-0 mb-2" />
        <div className="mt-2">
          <label className="form-label mb-0 text-dark fs-16">
            Blast Message
          </label>
          <div className="max-h-[150px] overflow-y-auto p-2 rounded">
            <p className="mb-0">{formData.BlastMessage}</p>
          </div>
        </div>
        <hr className="mt-0 mb-2" />
        <div className="mt-2">
          <label className="form-label mb-0 text-dark fs-16">Category</label>
          <p className="p-2">{formData.CategoryName}</p>
        </div>
        <hr className="my-0" />
        <div className="row mt-2">
          <div className="col-3">
            <label className="form-label mb-0 text-dark fs-16">
              Secure Message
            </label>
            <p className="p-2">{formData.SecureMessage ? "Yes" : "No"}</p>
          </div>
        </div>
        {!isEmailBlast && (
          <>
            <hr className="my-0" />
            <div className="row mt-2">
              <div className="col-3">
                <label className="form-label mb-0 text-dark fs-16">
                  Message Type
                </label>
                <p className="p-2">
                  {formData.MessageType ? "Unicode" : "Regular"}
                </p>
              </div>
            </div>
          </>
        )}
        <hr className="my-0" />
        <div className="row mt-2">
          <div className="col-3">
            <label className="form-label mb-0 text-dark fs-16">
              Caregiver Language
            </label>
            <p className="p-2">
              {formData.sendCaregiverLanguage ? "Yes" : "No"}
            </p>
          </div>
        </div>
        <hr />
        <div className="row mt-2">
          <div className="col-3">
            <label className="form-label mb-0 text-dark fs-16">
              Translated Language
            </label>

            <p className="p-2">
              {
                SmsBlastDatalanguage?.find(
                  (l) => l.ShortName === formData.Language
                )?.Name
              }
            </p>
          </div>
        </div>
        <h4 className="mt-2 ft-w600 heading-api-title text-dark font-20">
          Recipient Selection
        </h4>
        <label className="fs-16 mb-0" htmlFor>
          {isEmailBlast ? "Email" : "Numbers"}
        </label>
        <div className="form-control min-h-[100px] max-h-[150px] overflow-y-auto p-2 border border-gray-300 rounded flex flex-wrap gap-2 bg-gray-100">
          {formData.Contacts.map((c) => (
            <div
              key={c.Id}
              className="flex items-center h-[30px] bg-blue-600 text-white text-[13px] rounded pl-3 pr-3"
            >
              <span className="leading-none truncate max-w-[150px]">
                {isEmailBlast ? c.Contact : formatPhoneNumber(c.Contact)}
              </span>
            </div>
          ))}
        </div>
        <div className="confirm-information-save mt-3 text-end flex justify-end gap-2">
          <button
            type="button"
            name="previous"
            className="previous action-button-previous btn btn-success btn-success-new green-btn"
            value="Previous"
            onClick={prev}
          >
            <i className="ri-arrow-left-line" /> Previous
          </button>
          <button
            type="button"
            className=" btn btn-success h-[37px] mt-[10px] btn-success-new green-btn"
            onClick={handleSubmit(onSubmit)}
            disabled={btnLoader}
          >
            {btnLoader ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Saving...
              </>
            ) : (
              <>
                <i className="ri-send-plane-line" /> Save
              </>
            )}
          </button>
        </div>
      </div>
    </fieldset>
  );
}
