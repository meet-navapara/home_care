import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { OverlayTrigger, Popover } from "react-bootstrap";
const MAX_WORDS = 500;
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

const schema = yup.object().shape({
  Agency: yup.array().of(
    yup.object().shape({
      Logo: yup
        .mixed()
        .test("fileSize", "Image must be less than 2MB", (value) => {
          if (!value || typeof value === "string") return true;
          return value.size <= MAX_IMAGE_SIZE;
        })
        .test("fileType", "Only JPG, PNG or SVG files are allowed", (value) => {
          if (!value || typeof value === "string") return true;
          const allowedTypes = ["image/jpeg", "image/png", "image/svg+xml"];
          return allowedTypes.includes(value.type);
        }),
      EmailTemplate: yup
        .string()
        .test(
          "maxWords",
          `Email template must be at most ${MAX_WORDS} words`,
          (val) => (!val ? true : val.trim().split(/\s+/).length <= MAX_WORDS)
        ),
      SMSTemplate: yup
        .string()
        .test(
          "maxWords",
          `SMS template must be at most ${MAX_WORDS} words`,
          (val) => (!val ? true : val.trim().split(/\s+/).length <= MAX_WORDS)
        ),
      TaskIds: yup
        .string()
        .nullable()
        .test("no-duplicate", "Duplicate Task IDs are not allowed", (value) => {
          if (!value) return true;
          const arr = value
            .split(",")
            .map((v) => v.trim())
            .filter((v) => v !== "");
          const unique = new Set(arr);
          return unique.size === arr.length;
        }),
      TaskDetails: yup
        .array()
        .of(
          yup.object().shape({
            id: yup.string().required(),
            name: yup.string().required("Task name is required"),
            category: yup.string().required("Category name is required"),
          })
        )
        .default([]),
    })
  ),
});

const TimesheetAgencies = forwardRef(function TimesheetAgencies(
  { customizationData },
  ref
) {
  const {
    register,
    setValue,
    watch,
    setError,
    reset,
    clearErrors,
    trigger,
    formState: { errors },
  } = useForm({ defaultValues: { Agency: [] }, resolver: yupResolver(schema) });

  const Agencies = customizationData?.agencies;
  const apiErrors = useSelector((state) => state?.apiStatus?.error);
  const [agencyData, setAgencyData] = useState({});
  const [taskRows, setTaskRows] = useState({});

  const defaultTemplate =
    "{{agency_name}} - Hi {{caregiver_first_name}}, please submit your digital timesheet using the following link: {{timesheet_link}}.";

  useEffect(() => {
    if (!Array.isArray(Agencies)) return;
    const dict = {};
    Agencies.forEach((ag) => {
      if (!ag) return;
      dict[ag.AgencyID] = {
        imageFile: null,
        imagePreview: ag.AgencyLogo || "",
      };
    });
    setAgencyData(dict);
    setValue(
      "Agency",
      Agencies.map((ag) => {
        if (!ag) return {};
        let taskDetails = [];
        if (ag.TaskData) {
          try {
            const parsed = JSON.parse(ag.TaskData);
            if (Array.isArray(parsed)) {
              taskDetails = parsed.map((td) => ({
                id: String(td?.TaskID || ""),
                name: td?.TaskName || "",
                category: td?.CategoryName || "",
              }));
            }
          } catch (e) {
            console.error("Invalid TaskData JSON:", e);
          }
        }
        return {
          AgencyID: ag.AgencyID ?? "",
          HHaexchangeUrl: ag.HHaexchangeUrl ?? "",
          ENTCode: ag.ENTCode ?? "",
          EmailTemplate: ag.EmailTemplate || defaultTemplate,
          SMSTemplate: ag.SMSTemplate || defaultTemplate,
          MinimumPOCTask: ag.MinimumPOCTask || 0,
          MinimumPersonalTask: ag.MinimumPersonalTask || 0,
          TaskIds: ag.TaskIds || [],
          ReasonCode: ag.ReasonCode ?? 0,
          ActionCode: ag.ActionCode ?? 0,
          Logo: ag.AgencyLogo || null,
          TaskDetails: taskDetails,
        };
      })
    );
    setTaskRows(() => {
      const obj = {};
      Agencies.forEach((ag, idx) => {
        let taskDetails = [];
        if (ag?.TaskData) {
          try {
            const parsed = JSON.parse(ag.TaskData);
            if (Array.isArray(parsed)) {
              taskDetails = parsed.map((td) => ({
                id: String(td?.TaskID || ""),
                name: td?.TaskName || "",
                category: td?.CategoryName || "",
              }));
            }
          } catch {}
        }
        obj[idx] = taskDetails;
        setValue(`Agency[${idx}].TaskDetails`, taskDetails, {
          shouldValidate: false,
        });
      });
      return obj;
    });
  }, [Agencies, setValue]);

  useEffect(() => {
    if (customizationData && Agencies) {
      reset({
        Agency: Agencies.map((ag) => {
          let taskDetails = [];
          if (ag.TaskData) {
            try {
              console.log("TaskData", ag.TaskData);
              taskDetails = JSON.parse(ag.TaskData).map((td) => ({
                id: String(td.TaskID),
                name: td.TaskName,
                category: td.CategoryName,
              }));
            } catch (error) {
              console.error("Invalid TaskData JSON:", error);
            }
          }
          console.log("taskDetails", taskDetails);
          return {
            AgencyID: ag.AgencyID,
            Id: ag.Id,
            Logo: ag.AgencyLogo || "",
            EmailTemplate: ag.EmailTemplate || defaultTemplate,
            SMSTemplate: ag.SMSTemplate || defaultTemplate,
            ReasonCode: ag.ReasonCode ?? 0,
            ActionCode: ag.ActionCode ?? 0,
            TaskIds: ag.TaskIds || "",
            TaskDetails: taskDetails ? taskDetails : null,
          };
        }),
      });
    }
  }, [customizationData, Agencies, reset]);

  const handleImageUpload = (agencyId, event, index) => {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_SIZE) {
      setError(`Agency[${index}].Logo`, {
        type: "manual",
        message: "Image must be less than 2MB",
      });
      return;
    } else {
      clearErrors(`Agency[${index}].Logo`);
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setAgencyData((prev) => ({
        ...prev,
        [agencyId]: {
          ...prev[agencyId],
          imageFile: file,
          imagePreview: reader.result,
        },
      }));
      setValue(`Agency[${index}].Logo`, file, { shouldValidate: true });
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors)?.forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  const placeholderPopover = (
    <Popover id="popover-basic">
      <Popover.Body>
        Dynamic Variables: <br />
        {`{{caregiver_first_name}}
{{caregiver_last_name}}
{{caregiver_full_name}}
{{agency_name}}
{{timesheet_link}}
{{visit_date}} {{caregiver_code}} {{time_and_attendance_pin}} {{patient_name}} {{open_timesheet}}`}
      </Popover.Body>
    </Popover>
  );

  const buildPayload = (data) => {
    const mergedAgencies = Agencies?.map((ag, index) => {
      const taskDetails = data.Agency[index]?.TaskDetails || [];
      const transformedTaskDetails = taskDetails.map((row) => ({
        TaskID: Number(row.id),
        TaskName: row.name,
        CategoryName: row.category,
      }));
      const updatedTaskIds = transformedTaskDetails
        .map((td) => td.TaskID)
        .join(", ");
      return {
        ...ag,
        AgencyLogo: data.Agency[index]?.Logo || "",
        EmailTemplate: data.Agency[index]?.EmailTemplate || "",
        SMSTemplate: data.Agency[index]?.SMSTemplate || "",
        MinimumPOCTask: Number(data.Agency[index]?.MinimumPOCTask || 0),
        MinimumPersonalTask: Number(
          data.Agency[index]?.MinimumPersonalTask || 0
        ),
        ReasonCode: Number(data.Agency[index]?.ReasonCode || 0),
        ActionCode: Number(data.Agency[index]?.ActionCode || 0),
        HHaexchangeUrl: data.Agency[index]?.HHaexchangeUrl || "",
        ENTCode: data.Agency[index]?.ENTCode || "",
        TaskData: JSON.stringify(transformedTaskDetails),
        TaskIds: updatedTaskIds,
      };
    });
    const agenciesJson = { Agency: mergedAgencies };
    const files = [];
    mergedAgencies?.forEach((_, index) => {
      const val = data.Agency[index]?.Logo;
      if (val instanceof File)
        files.push({ key: `Agency[${index}][AgencyLogo]`, file: val });
    });
    return { agenciesJson, files };
  };

  useEffect(() => {
    const subscription = watch((value) => {
      const agencies = value?.Agency || [];
      setTaskRows((prev) => {
        const next = { ...prev };
        agencies?.forEach((ag, idx) => {
          const val = ag?.TaskIds || "";
          const ids = val
            .split(",")
            .map((i) => i.trim())
            .filter((i) => i !== "");
          const prevRows = prev[idx] || [];
          next[idx] = ids.map((id) => {
            const existing = prevRows.find((r) => r.id === id);
            return existing ? { ...existing } : { id, name: "", category: "" };
          });
        });
        Object.keys(next).forEach((k) => {
          if (Number(k) >= agencies.length) delete next[k];
        });
        return next;
      });
    });
    return () => subscription.unsubscribe();
  }, []);

  const removeTaskRow = (index, taskId) => {
    setTaskRows((prev) => {
      const copy = { ...prev };
      copy[index] = (copy[index] || []).filter((r) => r.id !== taskId);
      setValue(`Agency[${index}].TaskDetails`, copy[index], {
        shouldValidate: true,
      });
      return copy;
    });
    const current = watch(`Agency[${index}].TaskIds`) || "";
    const updatedIDs = current
      .split(",")
      .map((i) => i.trim())
      .filter((i) => i !== "" && i !== taskId)
      .join(", ");
    setValue(`Agency[${index}].TaskIds`, updatedIDs, { shouldValidate: true });
  };

  useImperativeHandle(ref, () => ({
    async getPayload() {
      const data = { Agency: watch("Agency") };
      return buildPayload(data);
    },
    async validate() {
      const isValid = await trigger();
      return isValid;
    },
  }));

  return (
    <>
      <div className="bg-gray-50 py-3 px-6 rounded-lg shadow-sm">
        <h4 className="w-100 text-dark m-0 py-2 px-2 mb-3 fs-18 fw-medium rounded-top">
          Agency Settings
        </h4>
        {Agencies?.map((agency, index) => (
          <div
            key={agency.AgencyID}
            className="bg-white rounded-xl shadow group border border-gray-200 mb-6 p-6 transition-all hover:shadow-lg"
          >
            <div className="flex items-center mb-4">
              <span className="text-lg font-semibold">{agency.AgencyName}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[0.7fr_2fr] gap-10">
              <div>
                <label
                  className="text-sm font-medium text-gray-600 mb-2"
                  htmlFor={`logo-upload-${agency.AgencyID}`}
                >
                  Upload Logo
                </label>
                <div className="flex flex-col items-center bg-white rounded-lg shadow p-4 border border-gray-200">
                  <label
                    htmlFor={`logo-upload-${agency.AgencyID}`}
                    className="cursor-pointer flex flex-col items-center justify-center w-28 h-28 rounded-full border-2 border-dashed border-blue-400 hover:border-blue-600 bg-blue-50 transition mb-3"
                  >
                    {agencyData[agency.AgencyID]?.imagePreview ? (
                      <img
                        src={agencyData[agency.AgencyID].imagePreview}
                        alt="Preview"
                        className="w-full h-full object-contain rounded-full"
                      />
                    ) : (
                      <span className="text-xs text-blue-700 font-medium text-center">
                        Click to upload
                      </span>
                    )}
                    <input
                      id={`logo-upload-${agency.AgencyID}`}
                      type="file"
                      accept=".jpg,.jpeg,.png,.svg"
                      {...register(`Agency[${index}].Logo`)}
                      onChange={(e) =>
                        handleImageUpload(agency.AgencyID, e, index)
                      }
                      className="hidden"
                    />
                    <input
                      type="hidden"
                      value={agency.AgencyID}
                      {...register(`Agency[${index}].AgencyID`)}
                    />
                  </label>
                  {errors.Agency?.[index]?.Logo && (
                    <p className="text-red-600 text-center text-xs mt-1">
                      {errors.Agency[index].Logo.message}
                    </p>
                  )}
                  <p className="text-xs text-center text-gray-500">
                    JPG, PNG, or SVG. Max size 2MB.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-y-4 gap-x-10">
                <div>
                  <label className="flex text-sm font-medium text-gray-600 mb-2">
                    Reason Code
                  </label>
                  <input
                    type="text"
                    {...register(`Agency[${index}].ReasonCode`)}
                    onChange={(e) =>
                      setValue(
                        `Agency[${index}].ReasonCode`,
                        e.target.value.replace(/[^0-9]/g, "")
                      )
                    }
                    className={`form-control shadow-sm rounded-md ${
                      errors.Agency?.[index]?.ReasonCode ? "is-invalid" : ""
                    }`}
                  />
                  {errors.Agency?.[index]?.ReasonCode && (
                    <p className="invalid-feedback block">
                      {errors.Agency[index].ReasonCode.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="flex text-sm font-medium text-gray-600 mb-2">
                    Action Code
                  </label>
                  <input
                    type="text"
                    {...register(`Agency[${index}].ActionCode`)}
                    onChange={(e) =>
                      setValue(
                        `Agency[${index}].ActionCode`,
                        e.target.value.replace(/[^0-9]/g, "")
                      )
                    }
                    className={`form-control shadow-sm rounded-md ${
                      errors.Agency?.[index]?.ActionCode ? "is-invalid" : ""
                    }`}
                  />
                  {errors.Agency?.[index]?.ActionCode && (
                    <p className="invalid-feedback">
                      {errors.Agency[index].ActionCode.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-1"
                    htmlFor={`hha-url-${agency.AgencyID}`}
                  >
                    HHA Exchange URL
                    <span className="text-xs text-gray-400">
                      (e.g., https://app.hhaexchange.com)
                    </span>
                  </label>
                  <input
                    type="text"
                    id={`hha-url-${agency.AgencyID}`}
                    placeholder="Enter HHA Exchange base URL"
                    {...register(`Agency[${index}].HHaexchangeUrl`)}
                    className={`form-control shadow-sm rounded-md ${
                      errors.Agency?.[index]?.HHaexchangeUrl ? "is-invalid" : ""
                    }`}
                  />
                  {errors.Agency?.[index]?.HHaexchangeUrl && (
                    <p className="invalid-feedback block">
                      {errors.Agency[index].HHaexchangeUrl.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-1"
                    htmlFor={`ent-code-${agency.AgencyID}`}
                  >
                    ENT Code
                    <span className="text-xs text-gray-400">
                      (e.g., ENTXXXXXXXXXX)
                    </span>
                  </label>
                  <input
                    type="text"
                    id={`ent-code-${agency.AgencyID}`}
                    placeholder="Enter ENT code (from HHA Exchange)"
                    {...register(`Agency[${index}].ENTCode`)}
                    className={`form-control shadow-sm rounded-md ${
                      errors.Agency?.[index]?.ENTCode ? "is-invalid" : ""
                    }`}
                  />
                  {errors.Agency?.[index]?.ENTCode && (
                    <p className="invalid-feedback block">
                      {errors.Agency[index].ENTCode.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-1"
                    htmlFor={`minimum-poc-task-${agency.AgencyID}`}
                  >
                    Minimum POC Task
                  </label>
                  <input
                    type="text"
                    id={`minimum-poc-task-${agency.AgencyID}`}
                    className={`form-control ${
                      errors?.Agency?.[index]?.MinimumPOCTask
                        ? "is-invalid"
                        : ""
                    }`}
                    maxLength={3}
                    onKeyDown={(e) => {
                      const input = e.currentTarget;
                      const { selectionStart, selectionEnd, value } = input;
                      const allowedKeys = [
                        "Backspace",
                        "ArrowLeft",
                        "ArrowRight",
                        "Delete",
                        "Tab",
                      ];
                      if (!/^\d$/.test(e.key) && !allowedKeys.includes(e.key)) {
                        e.preventDefault();
                        return;
                      }
                      const nextValue =
                        value.substring(0, selectionStart) +
                        e.key +
                        value.substring(selectionEnd);

                      if (!isNaN(nextValue) && Number(nextValue) > 100) {
                        e.preventDefault();
                      }
                    }}
                    {...register(`Agency[${index}].MinimumPOCTask`)}
                    value={watch(`Agency[${index}].MinimumPOCTask`)}
                  />
                  {errors?.Agency?.[index]?.Agency?.[index]?.MinimumPOCTask && (
                    <p className="invalid-feedback block">
                      {errors.Agency[index].MinimumPOCTask.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-1"
                    htmlFor={`minimum-personal-task-${agency.AgencyID}`}
                  >
                    Minimum Personal Task
                  </label>
                  <input
                    type="text"
                    id={`minimum-personal-task-${agency.AgencyID}`}
                    className={`form-control ${
                      errors?.Agency?.[index]?.MinimumPersonalTask
                        ? "is-invalid"
                        : ""
                    }`}
                    maxLength={3}
                    onKeyDown={(e) => {
                      const input = e.currentTarget;
                      const { selectionStart, selectionEnd, value } = input;
                      const allowedKeys = [
                        "Backspace",
                        "ArrowLeft",
                        "ArrowRight",
                        "Delete",
                        "Tab",
                      ];
                      if (!/^\d$/.test(e.key) && !allowedKeys.includes(e.key)) {
                        e.preventDefault();
                        return;
                      }
                      const nextValue =
                        value.substring(0, selectionStart) +
                        e.key +
                        value.substring(selectionEnd);

                      if (!isNaN(nextValue) && Number(nextValue) > 100) {
                        e.preventDefault();
                      }
                    }}
                    {...register(`Agency[${index}].MinimumPersonalTask`)}
                    value={watch(`Agency[${index}].MinimumPersonalTask`)}
                  />
                  {errors?.Agency?.[index]?.MinimumPersonalTask && (
                    <p className="invalid-feedback block">
                      {errors.Agency[index].MinimumPersonalTask.message}
                    </p>
                  )}
                </div>
                <div className="col-span-2">
                  <label
                    className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-1"
                    htmlFor={`required-task-id-${index}`}
                  >
                    Required Task Id
                    <span className="text-xs text-gray-400">
                      (comma-separated, e.g. 101, 102, 103)
                    </span>
                  </label>
                  <input
                    type="text"
                    id={`required-task-id-${index}`}
                    className={`form-control ${
                      errors?.Agency?.[index]?.TaskIds ? "is-invalid" : ""
                    }`}
                    {...register(`Agency[${index}].TaskIds`)}
                    value={watch(`Agency[${index}].TaskIds`)} 
                    onChange={(e) => {
                      let val = e.target.value;
                      val = val.replace(/\n/g, ""); 
                      if (/^[0-9,\s]*$/.test(val)) { 
                        val = val.replace(/(?!,)\s+/g, ""); 
                        const arr = val
                          .split(",")
                          .map((v) => v.trim())
                          .filter(Boolean);
                        const unique = new Set(arr);
                        if (arr.length !== unique.size) {
                          setError(`Agency[${index}].TaskIds`, {
                            type: "manual",
                            message: "Duplicate Task IDs are not allowed",
                          });
                        } else {
                          clearErrors(`Agency[${index}].TaskIds`);
                        }
                        setValue(`Agency[${index}].TaskIds`, val, {
                          shouldValidate: true,
                        });
                      }
                    }} 
                    onBlur={() => {
                      let val = getValues(`Agency[${index}].TaskIds`) || "";
                      val = val.replace(/,\s*/g, ", ");
                      setValue(`Agency[${index}].TaskIds`, val, {
                        shouldValidate: true,
                      });
                    }}
                  />
                  {(taskRows[index] || []).length > 0 && (
                    <div className="mt-3">
                      <div className="flex items-center gap-4 mb-2 px-2">
                        <div className="w-48 text-sm font-semibold text-gray-700">
                          Task ID
                        </div>
                        <div className="flex-1 text-sm font-semibold text-gray-700">
                          Task Name
                        </div>
                        <div className="w-48 text-sm font-semibold text-gray-700">
                          Category Name
                        </div>
                        <div className="w-10" />
                      </div>
                      <div className="space-y-2">
                        {(taskRows[index] || []).map((row, taskIndex) => (
                          <div key={row.id} className="flex gap-4 px-2">
                            <div className="w-48">
                              <input
                                type="text"
                                value={row.id}
                                readOnly
                                className="form-control bg-gray-200 px-2 py-2 w-full"
                              />
                            </div>
                            <div className="flex-1">
                              <input
                                type="text"
                                {...register(
                                  `Agency[${index}].TaskDetails[${taskIndex}].name`
                                )}
                                value={row.name}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setTaskRows((prev) => {
                                    const copy = { ...prev };
                                    copy[index] = (copy[index] || []).map(
                                      (r, i) =>
                                        i === taskIndex
                                          ? { ...r, name: val }
                                          : r
                                    );
                                    setValue(
                                      `Agency[${index}].TaskDetails`,
                                      copy[index],
                                      { shouldValidate: true }
                                    );
                                    return copy;
                                  });
                                }}
                                className="form-control px-2 py-2 w-full"
                              />
                              {errors?.Agency?.[index]?.TaskDetails?.[taskIndex]
                                ?.name && (
                                <p className="text-danger text-xs mt-1">
                                  {
                                    errors.Agency[index].TaskDetails[taskIndex]
                                      .name.message
                                  }
                                </p>
                              )}
                            </div>
                            <div className="w-48">
                              <input
                                type="text"
                                {...register(
                                  `Agency[${index}].TaskDetails[${taskIndex}].category`
                                )}
                                value={row.category}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setTaskRows((prev) => {
                                    const copy = { ...prev };
                                    copy[index] = (copy[index] || []).map(
                                      (r, i) =>
                                        i === taskIndex
                                          ? { ...r, category: val }
                                          : r
                                    );
                                    setValue(
                                      `Agency[${index}].TaskDetails`,
                                      copy[index],
                                      { shouldValidate: true }
                                    );
                                    return copy;
                                  });
                                }}
                                className="form-control px-2 py-2 w-full"
                              />
                              {errors?.Agency?.[index]?.TaskDetails?.[taskIndex]
                                ?.category && (
                                <p className="text-danger text-xs mt-1">
                                  {
                                    errors.Agency[index].TaskDetails[taskIndex]
                                      .category.message
                                  }
                                </p>
                              )}
                            </div>
                            <div className="w-10 flex items-center justify-center">
                              <button
                                type="button"
                                onClick={() => removeTaskRow(index, row.id)}
                                className="btn btn-danger btn-danger-new btn-sm "
                                title="Remove"
                              >
                                <i className="ri-delete-bin-line" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {errors?.Agency?.[index]?.TaskIds && (
                    <p className="invalid-feedback block">
                      {errors.Agency[index].TaskIds.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="flex text-sm font-medium text-gray-600 mb-2">
                    Email Template
                    <OverlayTrigger
                      trigger="click"
                      placement="top"
                      overlay={placeholderPopover}
                    >
                      <i className="ri-question-line ms-2 cursor-pointer text-red-500" />
                    </OverlayTrigger>
                  </label>
                  <textarea
                    className={`w-full px-3 block py-2 form-control rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                      errors.Agency?.[index]?.EmailTemplate
                        ? "is-invalid"
                        : "border-gray-300 border-[1px]"
                    }`}
                    rows={10}
                    {...register(`Agency[${index}].EmailTemplate`)}
                    placeholder="Enter email template"
                  />
                  {errors.Agency?.[index]?.EmailTemplate && (
                    <p className="invalid-feedback block">
                      {errors.Agency[index].EmailTemplate.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex text-sm font-medium text-gray-600 mb-2">
                    SMS Template
                    <OverlayTrigger
                      trigger="click"
                      placement="top"
                      overlay={placeholderPopover}
                    >
                      <i className="ri-question-line cursor-pointer ms-2 text-red-500" />
                    </OverlayTrigger>
                  </label>
                  <textarea
                    className={`w-full px-3 block py-2 form-control rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                      errors.Agency?.[index]?.SMSTemplate
                        ? "is-invalid"
                        : "border-gray-300 border-[1px]"
                    }`}
                    rows={10}
                    {...register(`Agency[${index}].SMSTemplate`)}
                    placeholder="Enter SMS template"
                  />
                  {errors.Agency?.[index]?.SMSTemplate && (
                    <p className="invalid-feedback ">
                      {errors.Agency[index].SMSTemplate.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
});

export default TimesheetAgencies;
