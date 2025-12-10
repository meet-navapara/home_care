import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { GetPatientDocumentTypes } from "../../../../../Redux/Thunks/Admin/TimesheetThunks";

const TimesheetOffices = forwardRef(function TimesheetOffices(
  { customizationData, HHAAttachPDFChecked },
  ref
) {
  const dispatch = useDispatch();
  const Offices = customizationData?.offices;

  console.log("Offices", Offices);
  const {
    register,
    reset,
    watch,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm();

  const apiErrors = useSelector((s) => s?.apiStatus?.error);
  const [officeData, setOfficeData] = useState({});
  const [docTypeLoading, setDocTypeLoading] = useState({});

  useEffect(() => {
    if (Offices) {
      const newOfficeData = {};
      Offices.forEach((office) => {
        let parsedDocType = null;
        try {
          if (office.PatientDocumentType) {
            parsedDocType =
              typeof office.PatientDocumentType === "string"
                ? JSON.parse(office.PatientDocumentType)
                : office.PatientDocumentType;
          }
        } catch (e) {
          console.error(
            "Invalid PatientDocumentType JSON",
            office.PatientDocumentType
          );
        }
        newOfficeData[office.Id] = {
          accordionOpen: office.Status ?? false,
          dropdownValue: parsedDocType?.PatientDocumentTypeID || null,
          PatientDocumentType: parsedDocType,
          documentTypes: [],
          docTypesLoaded: false,
        };
      });
      setOfficeData(newOfficeData);

      reset({
        Offices: Offices.map((o) => ({
          Id: o.Id,
          Status: !!o.Status,
          PatientDocumentType: !!o.PatientDocumentType,
        })),
      });
    }
  }, [Offices, customizationData, reset]);

  const handleOfficeCheckboxChange = (officeId, checked) => {
    setOfficeData((prev) => ({
      ...prev,
      [officeId]: {
        ...prev[officeId],
        accordionOpen: checked,
        ...(checked
          ? {}
          : { dropdownValue: null, documentTypes: [], docTypesLoaded: false }),
      },
    }));
    if (!checked) clearErrors(`officeDropdown_${officeId}`);
  };

  const handleDropdownChange = (officeId, value) => {
    setOfficeData((prev) => ({
      ...prev,
      [officeId]: { ...prev[officeId], dropdownValue: value },
    }));
    if (value) clearErrors(`officeDropdown_${officeId}`);
  };

  const handleGetDocumentTypeClick = async (Id, officeId) => {
    try {
      setDocTypeLoading((prev) => ({ ...prev, [Id]: true }));
      const result = await dispatch(GetPatientDocumentTypes(officeId)).unwrap();
      setOfficeData((prev) => ({
        ...prev,
        [Id]: {
          ...prev[Id],
          documentTypes: result || [],
          docTypesLoaded: true,
        },
      }));
    } catch (err) {
      console.error("Failed to fetch document types", err);
    } finally {
      setDocTypeLoading((prev) => ({ ...prev, [Id]: false }));
    }
  };

  const validateOfficeDropdowns = (data) => {
    const { Offices } = data;
    let ok = true;
    if (HHAAttachPDFChecked) {
      Offices?.forEach((off) => {
        if (off.Status) {
          const sel = officeData[off.Id]?.dropdownValue;
          if (!sel) {
            setError(`officeDropdown_${off.Id}`, {
              type: "manual",
              message: "Please select Patient Document Type",
            });
            ok = false;
          }
        }
      });
    }
    return ok;
  };

  const buildPayload = (data) => {
    const merged = data?.Offices?.map(
      ({ OfficeName, AgencyId, OfficeId, ...off }) => ({
        ...off,
        PatientDocumentType:
          officeData[off.Id]?.documentTypes?.length === 0
            ? [officeData[off.Id]?.PatientDocumentType]?.find(
                (doc) =>
                  doc?.PatientDocumentTypeID ===
                  officeData[off.Id]?.dropdownValue
              ) || null
            : officeData[off.Id]?.documentTypes?.find(
                (doc) =>
                  doc?.PatientDocumentTypeID ===
                  officeData[off.Id]?.dropdownValue
              ) || null,
      })
    );
    return { Offices: merged };
  };

  useImperativeHandle(ref, () => ({
    async getPayload() {
      const data = {
        Offices: watch("Offices"),
      };
      if (!validateOfficeDropdowns(data))
        throw new Error("Office dropdown validation failed");
      return buildPayload(data);
    },
  }));

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  return (
    HHAAttachPDFChecked &&
    Offices?.map((office, index) => (
      <div
        key={office.Id}
        className={`row bg-light py-2 px-4 align-items-center ${
          officeData?.accordionOpen ? "pb-3" : ""
        } ${index !== Offices.length - 1 ? "border-bottom" : "rounded-bottom"}`}
      >
        <div className="bg-gray-50 col-md-8 border rounded-lg shadow-sm my-3 p-3">
          <div className="row px-2 align-items-center ">
            <div className="col-6">
              <label className="ft-14 form-check-label">
                {office.OfficeName}
              </label>
            </div>
            <div className="col-3">
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  {...register(`Offices.${index}.Status`)}
                  onChange={(e) =>
                    handleOfficeCheckboxChange(office.Id, e.target.checked)
                  }
                />
                <div
                  className="w-9 h-5 bg-gray-200 rounded-full relative peer transition-colors duration-300 
                        ease-in-out peer-checked:bg-blue-600
                        after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                        after:bg-white after:border-gray-300 after:border after:rounded-full
                        after:h-4 after:w-4 after:transition-all after:duration-300 after:ease-in-out
                        peer-checked:after:translate-x-4 peer-checked:after:border-white"
                ></div>
              </label>
              <input
                type="hidden"
                value={office.Id}
                {...register(`Offices.${index}.Id`)}
              />
            </div>
          </div>
          {officeData[office.Id]?.accordionOpen && (
            <div className="mx-3 ">
              <div className="row bg-gray-50 p-3 items-baseline rounded mt-2 shadow-sm border">
                <div className="mb-3 flex items-end gap-2">
                  <div className="flex-1">
                    <label className="form-label">
                      Select Patient Document Type
                      {HHAAttachPDFChecked && (
                        <span className="text-danger"> *</span>
                      )}
                    </label>

                    <select
                      className={`form-select ${
                        !officeData[office.Id]?.docTypesLoaded
                          ? "cursor-not-allowed"
                          : ""
                      } ${
                        errors?.[`officeDropdown_${office.Id}`]
                          ? "is-invalid"
                          : ""
                      }`}
                      value={officeData[office.Id]?.dropdownValue || ""}
                      onChange={(e) =>
                        handleDropdownChange(office.Id, e.target.value)
                      }
                      disabled={!officeData[office.Id]?.docTypesLoaded}
                      {...(!officeData[office.Id]?.docTypesLoaded && {
                        "data-tooltip":
                          "First click on Get Document Type button",
                      })}
                    >
                      <option value="">Select...</option>
                      {officeData[office.Id]?.documentTypes?.length === 0
                        ? [officeData[office.Id]?.PatientDocumentType]?.map(
                            (type) => (
                              <option
                                key={type?.PatientDocumentTypeID}
                                value={type?.PatientDocumentTypeID}
                              >
                                {type?.PatientDocumentType}
                              </option>
                            )
                          )
                        : officeData[office.Id]?.documentTypes?.map((type) => (
                            <option
                              key={type.PatientDocumentTypeID}
                              value={type.PatientDocumentTypeID}
                            >
                              {type.PatientDocumentType}
                            </option>
                          ))}
                    </select>
                    {errors?.[`officeDropdown_${office.Id}`] && (
                      <span className="invalid-feedback d-block">
                        {errors?.[`officeDropdown_${office.Id}`].message}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm h-9 flex items-center justify-center gap-1"
                    onClick={() =>
                      handleGetDocumentTypeClick(office.Id, office.OfficeId)
                    }
                    disabled={docTypeLoading[office.Id]}
                  >
                    {docTypeLoading[office.Id] && (
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></span>
                    )}
                    Get Patient Document Type
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    ))
  );
});
export default TimesheetOffices;
