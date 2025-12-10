import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiDeleteBin5Line,
} from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { yupResolver } from "@hookform/resolvers/yup";
import formatPhoneNumber from "../../../../../Utility/FormatUSNumber/FormatUSNumber";
import { editAgency } from "../../../../../Redux/Thunks/EditAgencyThunks/EditAgencyThunk";
import { agencyHHAOffices } from "../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/HHAOfficesThunks";
import { EditAgencyFormSchema } from "../../../../../FormsValidations/Validations";
import ReusableButton from "../../../../../Utility/GloballyButton/ReusableButton";

export default function EditAgencyForm({
  id,
  updateAgency,
  setUpdateAgency,
  generateId,
  getAgencyId,
}) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    setError,
    clearErrors,
    trigger,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(EditAgencyFormSchema(updateAgency?.Logo)),
    mode: "onChange", // Validate on change instead of submit
    defaultValues: {
      FirstName: updateAgency?.FirstName || "",
      LastName: updateAgency?.LastName || "",
      OrganizationName: updateAgency?.OrganizationName || "",
      ContactName: updateAgency?.ContactName || "",
      Email: updateAgency?.Email || "",
      Phone: updateAgency?.Phone || "",
      Fax: updateAgency?.Fax || "",
      Address: updateAgency?.Address || "",
      Status: updateAgency?.Status?.toString() || "true",
      Logo: updateAgency?.Logo || null,
      Offices: updateAgency?.Offices || [],
    },
  });

  // Watch form values to keep them in sync
  const watchedValues = watch();

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.apiStatus);
  const [previewImage, setPreviewImage] = useState(null);
  const [showDropdown, setShowDropdown] = useState(true);
  const [deleteOfficeRow, setDeleteOfficeRow] = useState([]);

  // Initialize form with updateAgency data when component mounts or updateAgency changes
  useEffect(() => {
    if (updateAgency) {
      const formData = {
        FirstName: updateAgency.FirstName || "",
        LastName: updateAgency.LastName || "",
        OrganizationName: updateAgency.OrganizationName || "",
        ContactName: updateAgency.ContactName || "",
        Email: updateAgency.Email || "",
        Phone: updateAgency.Phone || "",
        Fax: updateAgency.Fax || "",
        Address: updateAgency.Address || "",
        Status: updateAgency.Status?.toString() || "true",
        Logo: updateAgency.Logo || null,
        Offices: updateAgency.Offices || [],
      };

      // Reset form with new data
      reset(formData);
    }
  }, [updateAgency, reset]);

  // Handle server errors
  useEffect(() => {
    const serverErrors = loading?.error?.[`agencyEdit-${id}`];
    if (serverErrors && typeof serverErrors === "object") {
      Object.entries(serverErrors).forEach(([field, message]) => {
        if (field.startsWith("Offices")) {
          const match = field.match(/Offices\[(\d+)\]\.(\w+)/);
          if (match) {
            const index = parseInt(match[1], 10);
            const subField = match[2];
            setError(`Offices[${index}].${subField}`, {
              type: "manual",
              message,
            });
          } else {
            setError("Offices", { type: "manual", message });
          }
        } else {
          setError(field, { type: "manual", message });
        }
      });
    }
  }, [loading?.error, setError, id]);

  const handleUpdateChange = (e) => {
    const { name, value, type, files } = e.target;

    const newValue = type === "checkbox" ? e.target.checked : value || "";
    setUpdateAgency((prev) => ({
      ...prev,
      [name]: newValue,
    }));
    setValue(name, newValue, { shouldValidate: true, shouldDirty: true });

    // Clear any existing errors for this field
    clearErrors(name);
  };

  const addOffice = () => {
    const newOffice = {
      id: generateId(),
      AgencyId: "",
      OfficeId: "",
      OfficeName: "",
      Status: true,
    };

    const currentOffices = watchedValues.Offices || [];
    const updatedOffices = [...currentOffices, newOffice];

    setUpdateAgency((prev) => ({
      ...prev,
      Offices: updatedOffices,
    }));

    setValue("Offices", updatedOffices, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const removeOffice = (officeId) => {
    const currentOffices = watchedValues.Offices || [];
    const officeToRemove = currentOffices.find(
      (office) => office.id === officeId
    );
    const updatedOffices = currentOffices.filter(
      (office) => office.id !== officeId
    );

    setUpdateAgency((prev) => ({
      ...prev,
      Offices: updatedOffices,
    }));

    setValue("Offices", updatedOffices, {
      shouldValidate: true,
      shouldDirty: true,
    });

    if (officeToRemove && officeToRemove.Id) {
      setDeleteOfficeRow((prev) => [...prev, officeToRemove.Id]);
    }
  };

  const handleOfficeChange = (officeId, field, value) => {
    const currentOffices = watchedValues.Offices || [];
    const officeIndex = currentOffices.findIndex(
      (office) => office.id === officeId
    );

    if (officeIndex !== -1) {
      const updatedOffices = currentOffices.map((office, index) =>
        index === officeIndex ? { ...office, [field]: value } : office
      );

      setUpdateAgency((prev) => ({
        ...prev,
        Offices: updatedOffices,
      }));

      setValue(`Offices[${officeIndex}].${field}`, value, {
        shouldValidate: true,
        shouldDirty: true,
      });
      setValue("Offices", updatedOffices, {
        shouldValidate: true,
        shouldDirty: true,
      });

      // Clear field-specific errors
      clearErrors(`Offices[${officeIndex}].${field}`);
    }
  };

  const handleUpdate = async (data) => { 
    try {
      clearErrors();

      const formData = new FormData();
      formData.append("FirstName", data.FirstName?.trim() || "");
      formData.append("LastName", data.LastName?.trim() || "");
      formData.append("OrganizationName", data.OrganizationName?.trim() || "");
      formData.append("UserId", updateAgency.UserId?.trim() || "");
      formData.append("ContactName", data.ContactName?.trim() || "");
      formData.append("Email", data.Email?.trim() || "");
      formData.append("Phone", data.Phone?.trim() || "");
      formData.append("Fax", data.Fax?.trim() || "");
      formData.append("Address", data.Address?.trim() || "");
      formData.append("Status", data.Status === "true" || data.Status === true); 
      if (updateAgency.Logo instanceof File) {
        formData.append("Logo", updateAgency.Logo);
      }

      if (!data.Offices || data.Offices.length === 0) {
        formData.append("Offices", JSON.stringify([]));
      } else {
        data.Offices.forEach((office, index) => {
          formData.append(`Offices[${index}][Id]`, office.Id || "");
          formData.append(
            `Offices[${index}][AgencyId]`,
            office.AgencyId?.toString().trim() || ""
          );
          formData.append(
            `Offices[${index}][OfficeId]`,
            office.OfficeId?.toString().trim() || ""
          );
          formData.append(
            `Offices[${index}][OfficeName]`,
            office.OfficeName?.trim() || ""
          );
          formData.append(
            `Offices[${index}][Status]`,
            office.Status === true || office.Status === "true"
          );
        });
      }

      if (deleteOfficeRow.length > 0) {
        deleteOfficeRow.forEach((id, i) =>
          formData.append(`DeleteOfficeRow[${i}][Id]`, id)
        );
      }

      await dispatch(
        editAgency({ id, formData, buttonKey: `agencyEdit-${id}` })
      ).unwrap();

      getAgencyId();
      dispatch(agencyHHAOffices(id));
      setDeleteOfficeRow([]);

      // Clear preview image after successful update
      setPreviewImage(null);

      // Reset form with submitted data to keep isDirty false
      reset(data);
    } catch (error) {
      console.error("Update failed:", error);
      if (typeof error === "object") {
        // Errors are mapped in useEffect
      } else if (
        error ===
        "Cannot delete Offices because the related record exists in HHA Replication"
      ) {
        setDeleteOfficeRow([]);
        getAgencyId();
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(handleUpdate)}>
      <div className="row gy-2 mt-2 mb-2 agency-detail-row">
        {/* First Name */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">
            First Name<span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="off"
            {...register("FirstName")}
            type="text"
            value={watchedValues.FirstName || ""}
            onChange={handleUpdateChange}
            className={`form-control form-control-sm w-100 ${
              errors.FirstName ? "is-invalid" : ""
            }`}
            placeholder="First Name"
          />
          {errors.FirstName && (
            <div className="invalid-feedback block">
              {errors.FirstName.message}
            </div>
          )}
        </div>

        {/* Last Name */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">
            Last Name<span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="off"
            {...register("LastName")}
            type="text"
            value={watchedValues.LastName || ""}
            onChange={handleUpdateChange}
            className={`form-control form-control-sm w-100 ${
              errors.LastName ? "is-invalid" : ""
            }`}
            placeholder="Last Name"
          />
          {errors.LastName && (
            <div className="invalid-feedback block">
              {errors.LastName.message}
            </div>
          )}
        </div>

        {/* Agency Name */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">
            Agency Name<span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="off"
            {...register("OrganizationName")}
            type="text"
            value={watchedValues.OrganizationName || ""}
            onChange={handleUpdateChange}
            className={`form-control form-control-sm w-100 ${
              errors.OrganizationName ? "is-invalid" : ""
            }`}
            placeholder="Agency Name"
          />
          {errors.OrganizationName && (
            <div className="invalid-feedback block">
              {errors.OrganizationName.message}
            </div>
          )}
        </div>

        {/* Contact Name */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">
            Contact Name<span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="off"
            {...register("ContactName")}
            type="text"
            value={watchedValues.ContactName || ""}
            onChange={handleUpdateChange}
            className={`form-control form-control-sm w-100 ${
              errors.ContactName ? "is-invalid" : ""
            }`}
            placeholder="Contact Name"
          />
          {errors.ContactName && (
            <div className="invalid-feedback block">
              {errors.ContactName.message}
            </div>
          )}
        </div>

        {/* Email */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">
            Email<span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="off"
            {...register("Email")}
            type="email"
            value={watchedValues.Email || ""}
            onChange={handleUpdateChange}
            className={`form-control form-control-sm w-100 ${
              errors.Email ? "is-invalid" : ""
            }`}
            placeholder="Email"
          />
          {errors.Email && (
            <div className="invalid-feedback block">{errors.Email.message}</div>
          )}
        </div>

        {/* Phone */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">
            Phone<span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="off"
            {...register("Phone")}
            type="text"
            value={watchedValues.Phone || ""}
            onChange={(e) => {
              const formattedValue = formatPhoneNumber(e.target.value);
              setValue("Phone", formattedValue, {
                shouldValidate: true,
                shouldDirty: true,
              });
              setUpdateAgency((prev) => ({ ...prev, Phone: formattedValue }));
              clearErrors("Phone");
            }}
            className={`form-control form-control-sm w-100 ${
              errors.Phone ? "is-invalid" : ""
            }`}
            placeholder="Phone"
            maxLength={14}
          />
          {errors.Phone && (
            <div className="invalid-feedback block">{errors.Phone.message}</div>
          )}
        </div>

        {/* Fax */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">Fax</label>
          <div className="input-group">
            <input
              autoComplete="off"
              {...register("Fax")}
              type="text"
              value={watchedValues.Fax || ""}
              onChange={(e) => {
                const formattedValue = formatPhoneNumber(e.target.value) || "";
                setValue("Fax", formattedValue, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
                setUpdateAgency((prev) => ({ ...prev, Fax: formattedValue }));
                clearErrors("Fax");
              }}
              className={`form-control form-control-sm w-100 ${
                errors.Fax ? "is-invalid" : ""
              }`}
              placeholder="Enter Fax Number"
              maxLength={14}
            />
          </div>
          {errors.Fax && (
            <div className="invalid-feedback block">{errors.Fax.message}</div>
          )}
        </div>

        {/* Address */}
        <div className="col-xxl-9 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">
            Address<span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="off"
            {...register("Address")}
            type="text"
            value={watchedValues.Address || ""}
            onChange={handleUpdateChange}
            className={`form-control form-control-sm w-100 ${
              errors.Address ? "is-invalid" : ""
            }`}
            placeholder="Enter Address"
          />
          {errors.Address && (
            <div className="invalid-feedback block">
              {errors.Address.message}
            </div>
          )}
        </div>

        {/* Status */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">Status</label>
          <div className="input-group">
            <select
              {...register("Status")}
              value={watchedValues.Status || "true"}
              onChange={handleUpdateChange}
              className={`form-select form-select-sm ${
                errors.Status ? "is-invalid" : ""
              }`}
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>
          {errors.Status && (
            <div className="invalid-feedback block">
              {errors.Status.message}
            </div>
          )}
        </div>

        {/* Upload Logo */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">Upload Logo</label>
          <div className="input-group"> 
            <input
              type="file"
              accept="image/*"
              className={`form-control form-control-sm w-100 ${
                errors.Logo ? "is-invalid" : ""
              }`}
              {...register("Logo", {
                onChange: (e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const previewUrl = URL.createObjectURL(file);
                    setPreviewImage(previewUrl);
                    setUpdateAgency((prev) => ({ ...prev, Logo: file })); 
                    setValue("Logo", file, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                  }
                },
              })}
            />
          </div>
          {/* Show preview image with proper priority */}
          {previewImage ? (
            <div className="mt-2">
              <img
                src={previewImage}
                className="w-[100px] h-[100px] object-contain"
                alt="Logo Preview"
              />
            </div>
          ) : updateAgency?.Logo ? (
            <div className="mt-2">
              <img
                src={updateAgency.Logo}
                className="w-[100px] h-[100px] object-contain"
                alt="Current Logo"
              />
            </div>
          ) : null}
          {errors.Logo && (
            <div className="invalid-feedback block">{errors.Logo.message}</div>
          )}
        </div>

        {/* Offices Section */}
        <div className="table-responsive mb-2">
          <table className="table table-replicationd-etails">
            <thead>
              <tr>
                <th colSpan={4} className="py-1 align-middle">
                  Offices
                </th>
                <th className="py-1 text-center align-middle text-center cursor-pointer w-[150px] min-w-[150px]">
                  <button
                    type="button"
                    onClick={() => setShowDropdown(!showDropdown)}
                  >
                    {showDropdown ? (
                      <RiArrowUpSLine className="text-[20px] m-auto" />
                    ) : (
                      <RiArrowDownSLine className="text-[20px] m-auto" />
                    )}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className={`${showDropdown ? "" : "hidden"}`}>
              <tr>
                {errors.Offices && !Array.isArray(errors.Offices) && (
                  <td className="p-2">
                    <div className="invalid-feedback block">
                      {errors.Offices.message}
                    </div>
                  </td>
                )}
                <td className="text-end p-2" colSpan={5}>
                  <button
                    type="button"
                    className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                    onClick={addOffice}
                  >
                    + Add
                  </button>
                </td>
              </tr>
              {(watchedValues.Offices || []).map((office, index) => (
                <tr key={office.id}>
                  <td>
                    <div className="col">
                      <label className="form-label mb-0 ft-14">Agency Id</label>
                      <input
                        autoComplete="off"
                        {...register(`Offices[${index}].AgencyId`)}
                        type="text"
                        value={office.AgencyId || ""}
                        onChange={(e) =>
                          handleOfficeChange(
                            office.id,
                            "AgencyId",
                            e.target.value.replace(/[^0-9]/g, "")
                          )
                        }
                        className={`form-control form-control-sm w-100 ${
                          errors.Offices?.[index]?.AgencyId ? "is-invalid" : ""
                        }`}
                      />
                      {errors.Offices?.[index]?.AgencyId && (
                        <div className="invalid-feedback block">
                          {errors.Offices[index].AgencyId.message}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="col">
                      <label className="form-label mb-0 ft-14">Office Id</label>
                      <input
                        autoComplete="off"
                        {...register(`Offices[${index}].OfficeId`)}
                        type="text"
                        value={office.OfficeId || ""}
                        onChange={(e) =>
                          handleOfficeChange(
                            office.id,
                            "OfficeId",
                            e.target.value.replace(/[^0-9]/g, "")
                          )
                        }
                        className={`form-control form-control-sm w-100 ${
                          errors.Offices?.[index]?.OfficeId ? "is-invalid" : ""
                        }`}
                      />
                      {errors.Offices?.[index]?.OfficeId && (
                        <div className="invalid-feedback block">
                          {errors.Offices[index].OfficeId.message}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="col">
                      <label className="form-label mb-0 ft-14">
                        Office Name
                      </label>
                      <input
                        autoComplete="off"
                        {...register(`Offices[${index}].OfficeName`)}
                        type="text"
                        value={office.OfficeName || ""}
                        onChange={(e) =>
                          handleOfficeChange(
                            office.id,
                            "OfficeName",
                            e.target.value
                          )
                        }
                        className={`form-control form-control-sm w-100 ${
                          errors.Offices?.[index]?.OfficeName
                            ? "is-invalid"
                            : ""
                        }`}
                      />
                      {errors.Offices?.[index]?.OfficeName && (
                        <div className="invalid-feedback block">
                          {errors.Offices[index].OfficeName.message}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="col">
                      <label className="form-label mb-0 ft-14">Status</label>
                      <label className="block items-center cursor-pointer">
                        <input
                          autoComplete="off"
                          type="checkbox"
                          {...register(`Offices[${index}].Status`)}
                          className="sr-only peer form-control"
                          checked={
                            office.Status === true || office.Status === "true"
                          }
                          onChange={(e) =>
                            handleOfficeChange(
                              office.id,
                              "Status",
                              e.target.checked
                            )
                          }
                        />
                        <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
                      </label>
                      {errors.Offices?.[index]?.Status && (
                        <div className="invalid-feedback block">
                          {errors.Offices[index].Status.message}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="text-center align-middle">
                    <button
                      type="button"
                      className="btn btn-danger text-nowrap ft-12 btn-round btn-sm-new green-btn inline-flex items-center gap-2"
                      onClick={() => removeOffice(office.id)}
                    >
                      <RiDeleteBin5Line className="inline" />{" "}
                      <span>Remove</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Submit Button */}
        <div className="col-12 mb-3 text-end">
          <ReusableButton
            label="Update Agency"
            type="submit"
            className="btn btn-success btn-success-new ft-12 btn-sm-new green-btn flex items-center ms-auto"
            isLoading={loading[`agencyEdit-${id}`]}
          />
        </div>
      </div>
    </form>
  );
}
