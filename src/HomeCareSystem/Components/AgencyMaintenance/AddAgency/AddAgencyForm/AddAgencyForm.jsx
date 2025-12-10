// Review Done

import React, { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";
import formatPhoneNumber from "../../../../../Utility/FormatUSNumber/FormatUSNumber";
import { addAgency } from "../../../../../Redux/Thunks/AgencyThunks/AgencyThunks";
import { SystemModules } from "../../../../../Redux/Thunks/AuthThunks";
import PasswordInput from "../../../../../Utility/PasswordToggle/PassswordInput";
import { AddAgencyFormSchema } from "../../../../../FormsValidations/Validations";
import { yupResolver } from "@hookform/resolvers/yup";
import { generateId } from "../../../../../Utility/GenerateId/GenerateId";
import ReusableButton from "../../../../../Utility/GloballyButton/ReusableButton";

export default function AddAgencyForm() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(AddAgencyFormSchema),
    defaultValues: {
      Offices: [{ AgencyId: "", OfficeId: "", OfficeName: "", Status: true }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "Offices",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector((state) => state.apiStatus);
  const apiErrors = useSelector(
    (state) => state.apiStatus.error?.addAgencyButton
  );

  // ReviewNotes :- P1- generateId should be move to common component

  // ReviewNotes :- P1- Remove unuse States

  let { permission } = useSelector((state) => state.auth);
  // ReviewNotes :- P2- Variable name should be change
  const [officeDropdown, setOfficeDropdown] = useState(true);
  // Add new office row
  const addOffice = () => {
    append({
      id: generateId(),
      AgencyId: "",
      OfficeId: "",
      OfficeName: "",
      Status: true,
    });
  };

  const removeOffice = (id) => {
    const index = fields.findIndex((field) => field.id === id);
    if (index !== -1) {
      remove(index);
    }
  };

  const [modules, setModules] = useState([]);
  const [selectedModuleIds, setSelectedModuleIds] = useState([]);
  // ReviewNotes :- P2- remove unuse States
  const permissionData = async () => {
    dispatch(SystemModules());
  };
  useEffect(() => {
    permissionData();
  }, []);

  useEffect(() => {
    if (permission) {
      // Set modules and selected IDs based on checked status
      setModules(permission);

      setSelectedModuleIds(selectedModuleIds?.map((module) => module.Id));
    }
  }, [permission]);

  // Handle individual checkbox selection
  const handleModuleChange = (moduleId) => {
    setSelectedModuleIds(
      (prev) =>
        prev.includes(moduleId)
          ? prev.filter((id) => id !== moduleId) // Remove if already selected
          : [...prev, moduleId] // Add if not selected
    );
  };

  // Handle "Select All" functionality
  const handleSelectAll = () => {
    if (selectedModuleIds.length === modules.length) {
      setSelectedModuleIds([]); // Deselect all
    } else {
      setSelectedModuleIds(modules.map((module) => module.Id)); // Select all
    }
  };

  // ReviewNotes :- P2- We should avoid console output in production
  // ReviewNotes :- P1- Record exceptions to remote logger
  const onSubmit = async (data) => {
    const requestMoldules = {
      Modules: selectedModuleIds.map((id) => ({ Id: id })),
    };
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === "Logo") {
        formData.append(key, value[0] || "");
      } else if (key === "Offices") {
        // ✅ skip this key — handled below
        return;
      } else {
        formData.append(key, typeof value === "string" ? value?.trim() : value);
      }
    });

    if (data.Offices.length > 0) {
      data.Offices.forEach((office, index) => {
        formData.append(`Offices[${index}][AgencyId]`, office.AgencyId?.trim());
        formData.append(`Offices[${index}][OfficeId]`, office.OfficeId?.trim());
        formData.append(
          `Offices[${index}][OfficeName]`,
          office.OfficeName?.trim()
        );
        formData.append(`Offices[${index}][Status]`, office.Status);
      });
    }

    if (requestMoldules?.Modules?.length === 0) {
      formData.append("Modules", []); // Send an empty array if all are blank
    } else {
      requestMoldules?.Modules?.forEach((module, index) => {
        formData.append(`Modules[${index}][Id]`, module.Id?.trim());
      });
    }

    //Add Agency
    dispatch(addAgency({ formData, buttonKey: "addAgencyButton", navigate }))
      .unwrap()
      .then(() => {
        reset();
      });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="row gy-2 mt-2 mb-2 agency-detail-row">
        {/* First Name */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="off"
            {...register("FirstName")}
            type="text"
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.FirstName?.message || apiErrors?.FirstName
                ? "is-invalid"
                : ""
            }`}
            placeholder="First Name"
          />

          <div className="invalid-feedback">
            {errors?.FirstName?.message || apiErrors?.FirstName}
          </div>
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
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.LastName?.message || apiErrors?.LastName
                ? "is-invalid"
                : ""
            }`}
            placeholder="Last Name"
          />

          <div className="invalid-feedback">
            {errors?.LastName?.message || apiErrors?.LastName}
          </div>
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
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.OrganizationName?.message || apiErrors?.OrganizationName
                ? "is-invalid"
                : ""
            }`}
            placeholder="Agency Name"
          />

          <div className="invalid-feedback ">
            {errors?.OrganizationName?.message || apiErrors?.OrganizationName}
          </div>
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
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.ContactName?.message || apiErrors?.ContactName
                ? "is-invalid"
                : ""
            }`}
            placeholder="Contact Name"
          />

          <div className="invalid-feedback">
            {errors?.ContactName?.message || apiErrors?.ContactName}
          </div>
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
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.Email?.message || apiErrors?.Email ? "is-invalid" : ""
            }`}
            placeholder="Email"
          />

          <div className="invalid-feedback">
            {errors?.Email?.message || apiErrors?.Email}
          </div>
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
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.Phone?.message || apiErrors?.Phone ? "is-invalid" : ""
            }`}
            onChange={(e) => {
              const formattedValue = formatPhoneNumber(e.target.value);
              setValue("Phone", formattedValue); // Ensure formatted value is always stored
            }}
            placeholder="Phone"
          />

          <div className="invalid-feedback block">
            {errors?.Phone?.message || apiErrors?.Phone}
          </div>
        </div>

        {/* Fax */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">Fax</label>

          <input
            autoComplete="off"
            {...register("Fax")}
            type="text"
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.Fax?.message || apiErrors?.Fax ? "is-invalid" : ""
            }`}
            value={watch("Fax")}
            onChange={(e) => {
              const formattedValue = formatPhoneNumber(e.target.value);
              setValue("Fax", formattedValue); // Ensure formatted value is always stored
            }}
            placeholder="Enter Fax Number"
          />

          <div className="invalid-feedback">
            {errors?.Fax?.message || apiErrors?.Fax}
          </div>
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
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.Address?.message || apiErrors?.Address ? "is-invalid" : ""
            }`}
            placeholder="Enter Address"
          />

          <div className="invalid-feedback">
            {errors?.Address?.message || apiErrors?.Address}
          </div>
        </div>

        {/* Password */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label htmlFor="basiInput" className="form-label mb-0 ft-14">
            Password<span className="text-red-500">*</span>
          </label>

          <PasswordInput
            apiErrors={errors?.Password?.message || apiErrors?.Password}
            register={register}
            name="Password"
            placeholder="Password"
          />
          {errors?.Password?.message || apiErrors?.Password ? (
            <div className="invalid-feedback block">
              {errors?.Password?.message || apiErrors?.Password}
            </div>
          ) : (
            ""
          )}
        </div>

        {/* Confirm Password */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label htmlFor="basiInput" className="form-label mb-0 ft-14">
            Confirm Password<span className="text-red-500">*</span>
          </label>
          <div className="input-group">
            <PasswordInput
              apiErrors={
                errors?.ConfirmPassword?.message || apiErrors?.ConfirmPassword
              }
              register={register}
              name="ConfirmPassword"
              placeholder="Confirm Password"
            />
          </div>
          {errors?.ConfirmPassword?.message || apiErrors?.ConfirmPassword ? (
            <div className="invalid-feedback block">
              {errors?.ConfirmPassword?.message || apiErrors?.ConfirmPassword}
            </div>
          ) : (
            ""
          )}
        </div>
        {/* Status */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">Status</label>
          <div className="input-group">
            <select
              {...register("Status")}
              className={`form-select form-select-sm ${
                apiErrors?.Status ? "is-invalid" : ""
              }`}
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>
          {apiErrors?.Status && (
            <div className="invalid-feedback block">{apiErrors?.Status}</div>
          )}
        </div>

        {/* Upload Logo */}
        <div className="col-xxl-3 col-md-6 mb-2">
          <label className="form-label mb-0 ft-14">Upload Logo</label>
          {/* ReviewNotes :- P1- Add help Text for image size */}
          <input
            autoComplete="off"
            {...register("Logo")}
            type="file"
            className={`form-control form-control-sm w-100 w-100 ${
              errors?.Logo?.message || apiErrors?.Logo ? "is-invalid" : ""
            }`}
            accept=".png, .jpg, .jpeg"
          />
          <div className="invalid-feedback ">
            {errors?.Logo?.message || apiErrors?.Logo}
          </div>
        </div>

        {/* Offices Section */}
        <div className="table-responsive mb-2">
          <table className="table table-replicationd-etails mb-0">
            <thead>
              <tr>
                <th colSpan={4} className="py-1 align-middle">
                  Offices<span className="text-red-500">*</span>
                </th>
                <th className="py-1 text-center text-center cursor-pointer w-[150px] min- w-[150px]">
                  <button
                    type="button"
                    onClick={() => setOfficeDropdown(!officeDropdown)}
                  >
                    {officeDropdown ? (
                      <RiArrowUpSLine className="text-[20px] m-auto" />
                    ) : (
                      <RiArrowDownSLine className="text-[20px] m-auto" />
                    )}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className={`${officeDropdown ? "" : "hidden"}`}>
              <tr>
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
              {fields.map((office, i) => (
                <tr key={office.id}>
                  <td>
                    <div className="col">
                      <label className="form-label mb-0 ft-14">Agency Id</label>
                      <input
                        autoComplete="off"
                        type="text"
                        {...register(`Offices.${i}.AgencyId`, {
                          onChange: (e) => {
                            e.target.value = e.target.value.replace(
                              /[^0-9]/g,
                              ""
                            );
                          },
                        })}
                        className={`form-control form-control-sm w-100 w-100 ${
                          errors.Offices?.[i]?.AgencyId ? "is-invalid" : ""
                        } `}
                      />
                      {errors.Offices?.[i]?.AgencyId && (
                        <span className="invalid-feedback">
                          {errors.Offices[i].AgencyId.message}
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="col">
                      <label className="form-label mb-0 ft-14">Office Id</label>
                      <input
                        autoComplete="off"
                        type="text"
                        {...register(`Offices.${i}.OfficeId`, {
                          onChange: (e) => {
                            e.target.value = e.target.value.replace(
                              /[^0-9]/g,
                              ""
                            );
                          },
                        })}
                        className={`form-control form-control-sm w-100 w-100 ${
                          errors.Offices?.[i]?.OfficeId ? "is-invalid" : ""
                        } `}
                      />
                      {errors.Offices?.[i]?.OfficeId && (
                        <span className="invalid-feedback">
                          {errors.Offices[i].OfficeId.message}
                        </span>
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
                        type="text"
                        {...register(`Offices.${i}.OfficeName`)}
                        className={`form-control form-control-sm w-100 w-100 ${
                          errors.Offices?.[i]?.OfficeName ? "is-invalid" : ""
                        } `}
                      />
                      {errors.Offices?.[i]?.OfficeName && (
                        <span className="invalid-feedback">
                          {errors.Offices[i].OfficeName.message}
                        </span>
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
                          {...register(`Offices.${i}.Status`)}
                          className="sr-only peer form-control"
                        />
                        <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
                      </label>
                    </div>
                  </td>

                  <td className="text-end ">
                    <button
                      type="button"
                      className="btn text-nowrap btn-danger ft-12 btn-round btn-sm-new green-btn"
                      onClick={() => removeOffice(office.id)}
                    >
                      <i className="ri-delete-bin-fill label-icon align-middle me-1" />{" "}
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {errors.Offices?.message || apiErrors?.Offices ? (
            <td className=" p-2">
              <div className="invalid-feedback block">
                {errors.Offices?.message || apiErrors?.Offices}
              </div>
            </td>
          ) : (
            ""
          )}
        </div>

        {/* Submit Button */}
        <div className="col-12 text-end">
          <ReusableButton
            label="Add Agency"
            type="submit"
            isLoading={loading[`addAgencyButton`]}
            className=" btn btn-success flex items-center justify-end ms-auto btn-success-new  text-white ft-13 btn-padding"
          />
        </div>
      </div>

      {loading["agencyAssignPermission"] ? (
        <Loader />
      ) : (
        <div
          className={`tab-pane fade show  `}
          id="permission-tab-pane"
          role="tabpanel"
          aria-labelledby="permission-tab"
        >
          <h3 className="mt-3 ft-w600 heading-api-title text-dark ft-18">
            Permissions<span className="text-red-500">*</span>
          </h3>
          {apiErrors?.Modules && (
            <td className=" p-2">
              <div className="invalid-feedback block">{apiErrors?.Modules}</div>
            </td>
          )}
          <div className="row gy-1 premission-block mt-3">
            <div className="col-12 flex justify-between items-center py-2">
              <div className="d-flex align-items-center">
                {" "}
                <input
                  autoComplete="off"
                  className="form-check-input me-2 mt-0"
                  type="checkbox"
                  id="formCheckselectAll"
                  checked={selectedModuleIds?.length === modules?.length}
                  onChange={handleSelectAll}
                />
                <label htmlFor="formCheckselectAll"> All</label>
              </div>{" "}
              {/* Submit Button */}
            </div>
            <hr className="my-1" />

            {modules.map((module, index) => (
              <>
                <div className="col-12 py-2" key={index + 1}>
                  <div className="d-flex align-items-center">
                    {" "}
                    <input
                      autoComplete="off"
                      className="form-check-input me-2 mt-0"
                      type="checkbox"
                      id={`formCheck-${index + 1}-${module.Id}`}
                      checked={selectedModuleIds?.includes(module.Id)}
                      onChange={() => handleModuleChange(module.Id)}
                    />
                    <label htmlFor={`formCheck-${index + 1}-${module.Id}`}>
                      {" "}
                      {module.ModuleName}
                    </label>
                  </div>
                </div>
                <hr className="my-1" />
              </>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
