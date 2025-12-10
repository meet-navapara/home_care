import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import {
  AddUpdateCutomization,
  GetCustomization,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import Loader from "../../../../Utility/Loader/Loader";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { yupResolver } from "@hookform/resolvers/yup";
import { TimesheetCustomizationSchema } from "../../../../FormsValidations/Validations";
import TimesheetOffices from "./TimesheetCustomizationGroup/TimesheetOffices";
import TimesheetAgencies from "./TimesheetCustomizationGroup/TimesheetAgencies";

export default function TimesheetCustomization() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(TimesheetCustomizationSchema),
    defaultValues: {
      Agency: [],
    },
  });

  const dispatch = useDispatch();

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.customization_add_update
  );

  const customizationData = useSelector(
    (state) => state?.timesheet?.customization
  );
  const loading = useSelector(
    (state) => state?.timesheet?.loading?.GetCustomization
  );
  const apiErrors = useSelector((state) => state?.apiStatus?.error);

  const getData = () => {
    dispatch(GetCustomization());
  };

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    console.log("customizationData", customizationData);
    if (customizationData?.customization) {
      reset({
        HHAAttachPDF: customizationData?.customization?.HHAAttachPDF || false,
        NoEVVVisits: customizationData?.customization?.NoEVVVisits || false,
        CaregiverSSN: customizationData?.customization?.CaregiverSSN || false,
        PatientMedicaId:
          customizationData?.customization?.PatientMedicaId || false,
        Coordinator: customizationData?.customization?.Coordinator || false,
        ContractsName: customizationData?.customization.ContractsName || false,
        TimeAndAttendancePIN:
          customizationData?.customization.TimeAndAttendancePIN || false,
        CaregiverCode: customizationData?.customization.CaregiverCode || false,
        NoSignatureReason:
          customizationData?.customization?.NoSignatureReason || false,
        AutomateHHAExchangePushFlag:
          customizationData?.customization?.AutomateHHAExchangePushFlag ||
          false,
        DisableEditRequestFlag:
          customizationData?.customization?.DisableEditRequestFlag || false,
        CaregiverVisitVisibilityDays:
          customizationData?.customization?.CaregiverVisitVisibilityDays,
        GeneralInstruction:
          customizationData?.customization?.GeneralInstruction || false,
        TimesheetViewSingleLink:
          customizationData?.customization?.TimesheetViewSingleLink || false,
        GeneralInstructionTextArea:
          customizationData?.customization?.GeneralInstructionTextArea || "",
        SupportVideoLink:
          customizationData?.customization?.SupportVideoLink || "",
      });
    }
  }, [customizationData, reset]);

  const handleEditorChange = (value) => {
    setValue("GeneralInstructionTextArea", value);
  };

  const officesRef = useRef(null);
  const agenciesRef = useRef(null);

  const onMainSubmit = async (data) => {
    const isAgenciesValid = await agenciesRef.current.validate();
    if (!isAgenciesValid) {
      return;
    }
    try {
      const cleanedText = (data.GeneralInstructionTextArea || "")
        .replace(/<(.|\n)*?>/g, "")
        .trim();
      if (!cleanedText) {
        data.GeneralInstructionTextArea = "";
      }
      const customizationPayload = {
        HHAAttachPDF: data?.HHAAttachPDF || false,
        NoEVVVisits: data?.NoEVVVisits || false,
        CaregiverSSN: data?.CaregiverSSN || false,
        PatientMedicaId: data?.PatientMedicaId || false,
        Coordinator: data?.Coordinator || false,
        ContractsName: data.ContractsName || false,
        TimeAndAttendancePIN: data.TimeAndAttendancePIN || false,
        CaregiverCode: data.CaregiverCode || false,
        NoSignatureReason: data?.NoSignatureReason || false,
        AutomateHHAExchangePushFlag: data?.AutomateHHAExchangePushFlag || false,
        DisableEditRequestFlag: data?.DisableEditRequestFlag || false,
        CaregiverVisitVisibilityDays: data?.CaregiverVisitVisibilityDays,
        GeneralInstruction: data?.GeneralInstruction || false,
        TimesheetViewSingleLink: data?.TimesheetViewSingleLink || false,
        GeneralInstructionTextArea: data?.GeneralInstructionTextArea || "",
        SupportVideoLink: data?.SupportVideoLink || "",
      };
      const officesPayload = (await officesRef.current?.getPayload?.()) || null;
      const agenciesBundle =
        (await agenciesRef.current?.getPayload?.()) || null;
      console.log("agenciesBundle", agenciesBundle);
      const fd = new FormData();
      Object.entries(customizationPayload)?.forEach(([key, value]) => {
        fd.append(key, value);
      });
      if (officesPayload) {
        fd.append("offices", JSON.stringify(officesPayload));
      }
      if (agenciesBundle?.agenciesJson) {
        agenciesBundle?.agenciesJson?.Agency?.forEach((agency, index) => {
          Object.entries(agency)?.forEach(([key, value]) => {
            if (key !== "AgencyName") {
              if (key === "AgencyLogo") {
                if (value instanceof File) {
                  fd.append(`Agency[${index}][${key}]`, value);
                } else {
                  fd.append(`Agency[${index}][${key}]`, "");
                }
              } else {
                fd.append(`Agency[${index}][${key}]`, value);
              }
            }
          });
        });
      }
      await dispatch(
        AddUpdateCutomization({
          formData: fd,
          buttonKey: "customization_add_update",
        })
      ).unwrap();
      getData();
    } catch (err) {
      console.error("Save All failed:", err);
    }
  };

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  const instructionsChecked = watch("GeneralInstruction");
  const HHAAttachPDFChecked = watch("HHAAttachPDF");

  return (
    <>
      <UseTitle formattedTitle="Customization | Timesheet Management" />
      <div className="main-content">
        <div className="page-content">
          {loading ? (
            <div className="relative h-[90vh]">
              <Loader />
            </div>
          ) : (
            <div className="container-fluid">
              <div className="mt-3">
                <div className="row ">
                  <div className="container-fluid py-2">
                    <form onSubmit={handleSubmit(onMainSubmit)}>
                      <div className="card relative h-100 rounded-lg  shadow-sm">
                        <div className="card-header sticky top-0 flex justify-between items-center bg-info-subtle p-3 rounded-t-lg">
                          <h4 className="mb-0 fs-18 fw-semibold text-theme-red ">
                            Timesheet Customization
                          </h4>
                          <div className="text-center">
                            <button
                              className="btn btn-success px-4"
                              type="submit"
                              disabled={btnLoader}
                            >
                              {btnLoader && (
                                <span
                                  className="spinner-border spinner-border-sm mr-2"
                                  role="status"
                                ></span>
                              )}
                              Update Customization
                            </button>
                          </div>
                        </div>
                        <div className="h-[70vh] overflow-y-auto card-body px-4">
                          <h4 className="w-100 text-dark my-0 mb-2 py-3 px-3 fs-18 fw-medium rounded-lg bg-light">
                            Customized Fields on Timesheet
                          </h4>
                          <div className="bg-white border rounded-lg p-4 py-2 mb-4 shadow-sm">
                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">Caregiver Code</label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("CaregiverCode")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">Caregiver SSN</label>
                              </div>
                              {console.log(watch("CaregiverSSN"))}
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("CaregiverSSN")}
                                    checked={watch("CaregiverSSN")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Caregiver Attendance Pin
                                </label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("TimeAndAttendancePIN")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Patient Medicaid Number
                                </label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("PatientMedicaId")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>

                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Patient Contract
                                </label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("ContractsName")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Coordinator Name
                                </label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("Coordinator")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                            <div className="row py-2 align-items-center">
                              <div className="col-4">
                                <label className="ft-14">
                                  General Instructions
                                </label>
                              </div>
                              <div
                                className={
                                  instructionsChecked ? "col-2" : "col-4"
                                }
                              >
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("GeneralInstruction")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                              {instructionsChecked && (
                                <div className="col-12 mt-3">
                                  <div
                                    className={`custom-quill-wrapper ${
                                      errors?.GeneralInstructionTextArea
                                        ? "border !border-red-500 rounded-md"
                                        : ""
                                    }`}
                                  >
                                    <ReactQuill
                                      theme="snow"
                                      value={watch(
                                        "GeneralInstructionTextArea"
                                      )}
                                      onChange={handleEditorChange}
                                      className="custom-quill-editor bg-white w-full"
                                    />
                                  </div>
                                  {errors?.GeneralInstructionTextArea && (
                                    <span className="invalid-feedback block">
                                      {
                                        errors?.GeneralInstructionTextArea
                                          ?.message
                                      }
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                            <div className="row py-3 px-3 form-group my-2 bg-light rounded-lg items-center">
                              <div className="col-4">
                                <label
                                  htmlFor="videoUrl"
                                  className="form-label form-label-sm ps-0 mb-0 ft-14"
                                >
                                  Need Help Video URL
                                </label>
                                <small className="form-text text-muted block mt-0.5">
                                  (optional) Paste a YouTube link for guidance
                                </small>
                              </div>
                              <div className="col-8 relative">
                                <i className="ri-link-m absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 text-lg"></i>
                                <input
                                  type="text"
                                  id="videoUrl"
                                  {...register("SupportVideoLink")}
                                  className={`form-control pe-9 py-2 ${
                                    errors?.SupportVideoLink ? "is-invalid" : ""
                                  }`}
                                />
                                {errors?.SupportVideoLink && (
                                  <span className="invalid-feedback block">
                                    {errors?.SupportVideoLink?.message}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <h4 className="w-100 text-dark my-0 mb-2 py-3 px-3 fs-18 fw-medium rounded-lg bg-light">
                            Timesheet Logic
                          </h4>
                          <div className="bg-white border rounded-lg p-4 py-2 mb-4 shadow-sm">
                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Patient Unable to Sign Feature
                                </label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("NoSignatureReason")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                          </div>
                          <div className="row  py-2 px-2 mt-1">
                            <div className="px-1">
                              <h4 className="w-100 text-dark my-0 py-3 px-3 fs-18 fw-medium rounded-lg bg-light">
                                System Settings
                              </h4>
                            </div>
                          </div>
                          <div
                            className="bg-white border rounded-lg p-3 py-2 mb-4 shadow-sm"
                            style={{
                              border: "1px solid #ddd",
                              borderRadius: "8px",
                            }}
                          >
                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Edit Request Feature
                                </label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("DisableEditRequestFlag")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                            <div className="row py-2 px-0 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Default Caregiver timesheet to summary view
                                  (bulk send one link per caregiver)
                                </label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("TimesheetViewSingleLink")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
                    after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                    after:bg-white after:border-gray-300 after:border after:rounded-full
                    after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
                    peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                            <div className="row py-2 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Automate HHA Exchange Push
                                </label>
                              </div>
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("AutomateHHAExchangePushFlag")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
              peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>

                            <div className="row py-2 px-0">
                              <div className="col-12">
                                <label className="ft-14 mt-2 fw-bold">
                                  More Visits Settings:
                                </label>
                              </div>
                              <div className="ps-4 w-full">
                                <div className="bg-light mt-2 px-3 ">
                                  <div className="row py-2 px-0 align-items-center border-b last:border-b-0">
                                    <div className="col-4">
                                      <label className="ft-14">
                                        Exclude Visits with No EVV
                                      </label>
                                    </div>
                                    <div className="col-3">
                                      <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                          type="checkbox"
                                          className="sr-only peer"
                                          {...register("NoEVVVisits")}
                                        />
                                        <div
                                          className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
                        after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                        after:bg-white after:border-gray-300 after:border after:rounded-full
                        after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
                        peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                        ></div>
                                      </label>
                                    </div>
                                  </div>
                                  <div className="row py-2 px-0 align-items-center border-b last:border-b-0">
                                    <div className="col-4">
                                      <label className="ft-14">
                                        Caregiver Visit Visibility Days
                                      </label>
                                    </div>
                                    <div className="col-3">
                                      <input
                                        type="text"
                                        {...register(
                                          "CaregiverVisitVisibilityDays"
                                        )}
                                        className={`form-control py-2 ${
                                          errors?.SupportVideoLink
                                            ? "is-invalid"
                                            : ""
                                        }`}
                                      />
                                      {errors?.SupportVideoLink && (
                                        <span className="invalid-feedback block">
                                          {errors?.SupportVideoLink?.message}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="row py-2 px-0 align-items-center border-b last:border-b-0">
                              <div className="col-4">
                                <label className="ft-14">
                                  Attach PDF to Patient Document Management
                                </label>
                              </div>
                              {console.log(
                                "HHAAttachPDFChecked",
                                HHAAttachPDFChecked
                              )}
                              <div className="col-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    {...register("HHAAttachPDF")}
                                  />
                                  <div
                                    className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 ease-in-out peer-checked:bg-blue-600
                    after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                    after:bg-white after:border-gray-300 after:border after:rounded-full
                    after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
                    peer-checked:after:translate-x-4 peer-checked:after:border-white"
                                  ></div>
                                </label>
                              </div>
                            </div>
                            <TimesheetOffices
                              ref={officesRef}
                              customizationData={customizationData}
                              HHAAttachPDFChecked={HHAAttachPDFChecked}
                            />
                          </div>
                          <TimesheetAgencies
                            ref={agenciesRef}
                            customizationData={customizationData}
                          />
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
