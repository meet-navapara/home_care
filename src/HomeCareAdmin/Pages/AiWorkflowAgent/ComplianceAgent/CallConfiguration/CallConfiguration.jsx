import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  GetAIWorkFlowComplianceCallConfiguration,
  GetCallConfigurationById,
  UpdateCallConfigurationInfo,
  UpdateCallConfigurationStatus,
} from "../../../../../Redux/Thunks/Admin/AIWorkFlowAgentThunks";
import Pagination from "../../../../../Utility/Pagination/Pagination";
import { useNavigate, useSearchParams } from "react-router-dom";
import Loader from "../../../../../Utility/Loader/Loader";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { resetAgencyState } from "../../../../../Redux/Slices/Admin/AIWorkFlowAgentSlice";
import NoDataFound from "../../../../../Utility/NoDataFound/NoDataFound";
import { OverlayTrigger, Popover, Spinner } from "react-bootstrap";
import { TimeFromISOString } from "../../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import moment from "moment";

// Validation schema using Yup
const schema = yup
  .object({
    StartCallTime: yup.string().required("Start Call Time is required"),
    EndCallTime: yup
      .string()
      .required("End Call Time is required")
      .test(
        "is-greater",
        "End Call Time must be after Start Call Time",
        function (value) {
          const { StartCallTime } = this.parent;
          return StartCallTime && value > StartCallTime;
        }
      ),
    DaysBeforeDeadline: yup
      .number()
      .typeError("Days Before Deadline must be a number")
      .required("Days Before Deadline is required")
      .min(0, "Must be 0 or greater"),
    RetryAttempts: yup
      .number()
      .typeError("Retry Attempts must be a number")
      .required("Retry Attempts is required")
      .min(0, "Must be 0 or greater"),
    ScriptTemplate: yup.string().required("Script Template is required"),
    SMSTemplate: yup.string().required("SMS Template is required"),
  })
  .required();

export default function CallConfiguration() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getCallConfiguration = useSelector(
    (state) =>
      state?.aiWorkflowAgent?.get_ai_workflow_compliance_call_configuration
  );

  const getCallConfigurationByIdData = useSelector(
    (state) => state?.aiWorkflowAgent?.get_call_configuration_by_id
  );

  const loading = useSelector(
    (state) =>
      state?.aiWorkflowAgent?.loading?.GetAIWorkFlowComplianceCallConfiguration
  );

  const getCallConfigurationByIdLoading = useSelector(
    (state) => state?.aiWorkflowAgent?.loading?.GetCallConfigurationById
  );

  const updateCallConfigurationLoading = useSelector(
    (state) => state?.apiStatus?.loading?.["update-call-configuration-info"]
  );
  const toggleLoading = useSelector((state) => state?.apiStatus?.loading || {});

  // Accordion open state for controlled open/close to show errors
  const [openAccordionId, setOpenAccordionId] = useState("flush-collapseOne");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      StartCallTime: "",
      EndCallTime: "",
      DaysBeforeDeadline: "",
      RetryAttempts: "",
      ScriptTemplate:
        "Hi {{caregiver_name}}, this is a call from AI Agent of Home Care. I'm following up because your {{compliance_item}} is due on {{due_date}}, and we haven't received it yet. Please email it to the office as soon as possible. Would you like me to send you a link with the information so you don't forget?",
      SMSTemplate:
        "{{caregiver_name}}, your {{compliance_item}} is due {{due_date}}. Please submit it to the office at xx@aiagent.com. Thank you.",
    },
  });
  console.log(
    getCallConfiguration,
    TimeFromISOString(getCallConfigurationByIdData?.StartCallTime, "24h")
  );
  useEffect(() => {
    if (getCallConfigurationByIdData?.Id) {
      reset({
        StartCallTime: getCallConfigurationByIdData?.StartCallTime
          ? TimeFromISOString(
              getCallConfigurationByIdData?.StartCallTime,
              "24h"
            )
          : "",
        EndCallTime: getCallConfigurationByIdData?.EndCallTime
          ? TimeFromISOString(getCallConfigurationByIdData?.EndCallTime, "24h")
          : "",
        DaysBeforeDeadline:
          getCallConfigurationByIdData.DaysBeforeDeadline ?? "",
        RetryAttempts: getCallConfigurationByIdData.RetryAttempts ?? "",
        ScriptTemplate:
          getCallConfigurationByIdData.ScriptTemplate ??
          "Hi {{caregiver_name}}, this is a call from AI Agent of Home Care. I'm following up because your {{compliance_item}} is due on {{due_date}}, and we haven't received it yet. Please email it to the office as soon as possible. Would you like me to send you a link with the information so you don't forget?",
        SMSTemplate:
          getCallConfigurationByIdData.SMSTemplate ??
          "{{caregiver_name}}, your {{compliance_item}} is due {{due_date}}. Please submit it to the office at xx@aiagent.com. Thank you.",
      });
    } else {
      reset({
        StartCallTime: "",
        EndCallTime: "",
        DaysBeforeDeadline: "",
        RetryAttempts: "",
        ScriptTemplate:
          "Hi {{caregiver_name}}, this is a call from AI Agent of Home Care. I'm following up because your {{compliance_item}} is due on {{due_date}}, and we haven't received it yet. Please email it to the office as soon as possible. Would you like me to send you a link with the information so you don't forget?",
        SMSTemplate:
          "{{caregiver_name}}, your {{compliance_item}} is due {{due_date}}. Please submit it to the office at xx@aiagent.com. Thank you.",
      });
    }
  }, [getCallConfigurationByIdData, reset]);

  // Auto open accordion based on errors
  useEffect(() => {
    if (
      errors?.StartCallTime ||
      errors.EndCallTime ||
      errors.DaysBeforeDeadline ||
      errors.RetryAttempts
    ) {
      setOpenAccordionId("flush-collapseOne");
    } else if (errors.ScriptTemplate || errors.SMSTemplate) {
      setOpenAccordionId("flush-collapseTwo");
    }
  }, [errors]);

  const [searchParams] = useSearchParams();

  const initialPage = parseInt(searchParams.get("Page")) || 1;

  const getCallConfigurationData = (data = {}) => {
    const pageToSend = data.Page || initialPage || 1;
    dispatch(GetAIWorkFlowComplianceCallConfiguration({ Page: pageToSend }));
  };

  useEffect(() => {
    getCallConfigurationData();
  }, []);
  const [selectedData, setSelectedData] = useState(null);
  const getCallConfigurationById = (data) => {
    console.log(data);
    setSelectedData({ ...data, Status: true });
    if (
      data?.CallConfigurationId == null ||
      data?.CallConfigurationId === undefined
    ) {
      dispatch(resetAgencyState());
    } else {
      dispatch(GetCallConfigurationById(data?.CallConfigurationId));
    }
  };

  const toggleCallConfigurationStatus = async (data, buttonKey) => {
    const updateData = {
      Status: !data?.Status,
      Id: data?.CallConfigurationId,
      ItemId: data?.ExpirationItemID,
      ItemName: data?.ExpirationItem,
    };
    console.log("updateData", updateData);
    await dispatch(
      UpdateCallConfigurationStatus({ data: updateData, buttonKey })
    ).unwrap();
    getCallConfigurationData();
  };

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(window.location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((value, key) => {
      paramsObject[key] = value;
    });
    getCallConfigurationData(paramsObject);
  };

  const handleUpdate = async (form) => {
    console.log(selectedData);
    const updatedData = {
      ...getCallConfigurationByIdData,
      StartCallTime: form?.StartCallTime,
      EndCallTime: form.EndCallTime,
      DaysBeforeDeadline: +form.DaysBeforeDeadline,
      RetryAttempts: +form.RetryAttempts,
      ScriptTemplate: form.ScriptTemplate,
      SMSTemplate: form.SMSTemplate,
      ItemId: selectedData?.ExpirationItemID,
      ItemName: selectedData?.ExpirationItem,
      Status: selectedData?.Status || false,
    };
    await dispatch(
      UpdateCallConfigurationInfo({
        data: updatedData,
        buttonKey: "update-call-configuration-info",
      })
    ).unwrap();
    getCallConfigurationData();

    document.getElementById("call-configuration-info-offcanvas-close").click();
  };

  // Time options for select dropdowns (1 hour gap, 24-hour format)
  const timeOptions = Array.from(
    { length: 24 },
    (_, i) => i.toString().padStart(2, "0") + ":00"
  );

  const placeholderPopover = (
    <Popover id="popover-basic">
      <Popover.Body>
        Dynamic Variables: <br />
        {`{{caregiver_first_name}}
  {{caregiver_last_name}}
  {{caregiver_name}}
  {{agency_name}}
  {{caregiver_code}} {{time_and_attendance_pin}} {{compliance_item}} {{due_date}}`}
      </Popover.Body>
    </Popover>
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 w-full mx-auto">
      {loading ? (
        <div className="relative h-96">
          <Loader />
        </div>
      ) : (
        <table className="table table-striped table-bordered table-responsive-sm table-sm">
          <thead className="table-light">
            <tr className="bg-gray-100">
              <th> Compliance Name </th>
              <th>Status</th>
              <th> View</th>
            </tr>
          </thead>
          <tbody>
            {getCallConfiguration?.data?.length > 0 ? (
              getCallConfiguration?.data?.map((item, index) => {
                const isLoading =
                  toggleLoading && toggleLoading[`toggle${index + 1}`];
                return (
                  <tr key={item.ExpirationItemID}>
                    <td>{item?.ExpirationItem}</td>
                    <td>
                      <div className="form-check form-switch ">
                        {toggleLoading &&
                        toggleLoading[`toggle${index + 1}`] ? (
                          <div className="relative w-10 h-5 rounded-full bg-gray-300 animate-pulse">
                            <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-md animate-slideToggle"></div>
                          </div>
                        ) : (
                          <input
                            className="form-check-input !w-[40px] !h-[20px]"
                            type="checkbox"
                            checked={item.Status === true}
                            data-bs-toggle="offcanvas"
                            data-bs-target={
                              !item?.CallConfigurationId &&
                              "#offcanvasCallConfiguaration"
                            }
                            aria-controls="offcanvasCallConfiguaration"
                            onChange={() => {
                              !item?.CallConfigurationId
                                ? getCallConfigurationById(item)
                                : toggleCallConfigurationStatus(
                                    item,
                                    `toggle${index + 1}`
                                  );
                            }}
                            disabled={
                              toggleLoading &&
                              Object.values(toggleLoading).some(Boolean)
                            }
                          />
                        )}
                      </div>
                    </td>
                    <td>
                      <button
                        data-tooltip="View Details"
                        className="btn-sm btn-primary text-[#fff] btn"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#offcanvasCallConfiguaration"
                        aria-controls="offcanvasCallConfiguaration"
                        onClick={() => {
                          getCallConfigurationById(item);
                          // Open offcanvas: bootstrap handles internally
                        }}
                      >
                        <i className="ri-eye-line"></i>
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <NoDataFound colSpan={4} />
            )}
          </tbody>
        </table>
      )}
      <Pagination
        handlePageChange={handlePageChange}
        totalResults={getCallConfiguration?.total}
        listingData={getCallConfiguration?.data}
        totalPages={getCallConfiguration?.totalPages}
        currentPage={getCallConfiguration?.currentPage}
      />

      {/* Accordion/Offcanvas for Config Edit */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex={-1}
        id="offcanvasCallConfiguaration"
        aria-labelledby="offcanvasCallConfiguarationLabel"
        data-bs-backdrop="static"
      >
        <div className="offcanvas-header py-2 bg-[#9c1510] call-view-title">
          <h5
            className="offcanvas-title text-white"
            id="offcanvasCallConfiguarationLabel"
          >
            Call Configuration
          </h5>
          <button
            type="button"
            id="call-configuration-info-offcanvas-close"
            className="btn-close opacity-100 invert btn-close-view-call"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body">
          {getCallConfigurationByIdLoading ? (
            <Loader />
          ) : (
            <form onSubmit={handleSubmit(handleUpdate)} noValidate>
              {/* Accordion Body */}
              <div
                className="accordion accordion-flush accordionSettings"
                id="accordionFlushExample"
              >
                {/* Accordion Item 1 */}
                <div className="accordion-item shadow-lg">
                  <h2 className="accordion-header" id="headingOne">
                    <button
                      className={`accordion-button py-3 ${
                        openAccordionId === "flush-collapseOne"
                          ? ""
                          : "collapsed"
                      }`}
                      type="button"
                      onClick={() =>
                        setOpenAccordionId(
                          openAccordionId === "flush-collapseOne"
                            ? null
                            : "flush-collapseOne"
                        )
                      }
                      aria-expanded={openAccordionId === "flush-collapseOne"}
                      aria-controls="flush-collapseOne"
                    >
                      Call Schedule Settings
                    </button>
                  </h2>
                  <div
                    id="flush-collapseOne"
                    className={`accordion-collapse collapse visible ${
                      openAccordionId === "flush-collapseOne" ? "show" : ""
                    }`}
                    aria-labelledby="headingOne"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      <div className="row">
                        <div className="col-6 mb-2">
                          <label className="form-label mb-0">
                            Start Call Time
                          </label>

                          <select
                            className={`form-select form-select-sm ${
                              errors?.StartCallTime ? "is-invalid" : ""
                            }`}
                            {...register("StartCallTime")}
                          >
                            <option value="">Select</option>
                            {timeOptions.map((time) => (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            ))}
                          </select>
                          {errors?.StartCallTime && (
                            <small className="text-danger">
                              {errors?.StartCallTime.message}
                            </small>
                          )}
                        </div>
                        <div className="col-6 mb-2">
                          <label className="form-label mb-0">
                            End Call Time
                          </label>
                          <select
                            className={`form-select form-select-sm ${
                              errors.EndCallTime ? "is-invalid" : ""
                            }`}
                            {...register("EndCallTime")}
                          >
                            <option value="">Select</option>
                            {timeOptions.map((time) => (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            ))}
                          </select>
                          {errors.EndCallTime && (
                            <small className="text-danger">
                              {errors.EndCallTime.message}
                            </small>
                          )}
                        </div>
                        <div className="col-12 mb-2">
                          <label className="form-label mb-0">
                            Days Before Deadline
                          </label>
                          <input
                            type="number"
                            className={`form-control form-control-sm ${
                              errors.DaysBeforeDeadline ? "is-invalid" : ""
                            }`}
                            {...register("DaysBeforeDeadline")}
                          />
                          {errors.DaysBeforeDeadline && (
                            <small className="text-danger">
                              {errors.DaysBeforeDeadline.message}
                            </small>
                          )}
                        </div>
                        <div className="col-12 mb-2">
                          <label className="form-label mb-0">
                            Retry Attempts
                          </label>
                          <input
                            type="number"
                            className={`form-control form-control-sm ${
                              errors.RetryAttempts ? "is-invalid" : ""
                            }`}
                            {...register("RetryAttempts")}
                          />
                          {errors.RetryAttempts && (
                            <small className="text-danger">
                              {errors.RetryAttempts.message}
                            </small>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Accordion Item 2 */}
                <div className="accordion-item mt-3 shadow-lg">
                  <h2 className="accordion-header" id="headingTwo">
                    <button
                      className={`accordion-button py-3 ${
                        openAccordionId === "flush-collapseTwo"
                          ? ""
                          : "collapsed"
                      }`}
                      type="button"
                      onClick={() =>
                        setOpenAccordionId(
                          openAccordionId === "flush-collapseTwo"
                            ? null
                            : "flush-collapseTwo"
                        )
                      }
                      aria-expanded={openAccordionId === "flush-collapseTwo"}
                      aria-controls="flush-collapseTwo"
                    >
                      Call Script Template
                    </button>
                  </h2>
                  <div
                    id="flush-collapseTwo"
                    className={`accordion-collapse collapse visible ${
                      openAccordionId === "flush-collapseTwo" ? "show" : ""
                    }`}
                    aria-labelledby="headingTwo"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      <div>
                        <label className="form-label">
                          Script Template
                          <OverlayTrigger
                            trigger="click"
                            placement="auto"
                            fallbackPlacement={[
                              "top",
                              "bottom",
                              "right",
                              "left",
                            ]}
                            overlay={placeholderPopover}
                          >
                            <i className="ri-question-line ms-2 cursor-pointer text-red-500" />
                          </OverlayTrigger>
                        </label>
                        <textarea
                          className={`form-control ${
                            errors.ScriptTemplate ? "is-invalid" : ""
                          }`}
                          rows={5}
                          {...register("ScriptTemplate")}
                          placeholder=""
                        />
                        {errors.ScriptTemplate && (
                          <small className="text-danger">
                            {errors.ScriptTemplate.message}
                          </small>
                        )}
                      </div>
                      <div>
                        <label className="form-label mt-4">
                          SMS Template
                          <OverlayTrigger
                            trigger="click"
                            placement="auto"
                            fallbackPlacement={[
                              "top",
                              "bottom",
                              "right",
                              "left",
                            ]}
                            overlay={placeholderPopover}
                          >
                            <i className="ri-question-line ms-2 cursor-pointer text-red-500" />
                          </OverlayTrigger>
                        </label>
                        <textarea
                          className={`form-control ${
                            errors.SMSTemplate ? "is-invalid" : ""
                          }`}
                          rows={5}
                          {...register("SMSTemplate")}
                        />
                        {errors.SMSTemplate && (
                          <small className="text-danger">
                            {errors.SMSTemplate.message}
                          </small>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <button
                className="btn float-end btn-success mt-3"
                type="submit"
                disabled={!isDirty || updateCallConfigurationLoading}
              >
                {updateCallConfigurationLoading ? (
                  <>
                    <Spinner className="me-1" size="sm" /> Updating...
                  </>
                ) : (
                  "Update"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
