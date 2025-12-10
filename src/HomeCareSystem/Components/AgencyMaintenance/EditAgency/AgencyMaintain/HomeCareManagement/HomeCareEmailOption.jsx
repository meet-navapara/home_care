import React, { useState } from "react";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import CustomMultiSelect from "../../CustomMultiSelect/CustomMultiSelect";
import { generateId } from "../../../../../../Utility/GenerateId/GenerateId";

export default function HomeCareEmailOption({
  register,
  updateHHAApis,
  setUpdateHHAApis,
  modulesList,
  apiErrors,
}) {
  const [showDropdown, setShowDropdown] = useState(true);

  const handleToggle = () => {
    setUpdateHHAApis((prev) => ({
      ...prev,
      IsHHAEmail: !prev.IsHHAEmail, // Toggle the value dynamically
    }));
  };
  // Add new HHAEmail row

  const addHHAEmail = () => {
    setUpdateHHAApis((prev) => ({
      ...prev,
      HHAEmail: [
        ...(Array.isArray(prev.HHAEmail) ? prev.HHAEmail : []),
        {
          id: generateId(), // ✅ Assign unique ID
          ModuleId: [],
          Host: "",
          Port: "",
          EmailAddress: "",
          Password: "",
          Encryption: "",
        },
      ],
    }));
  };

  // Remove HHAEmail row
  const removeHHAEmail = (id) => {
    setUpdateHHAApis((prev) => ({
      ...prev,
      HHAEmail: prev.HHAEmail.filter((item) => item.id !== id), // ✅ Remove by ID
    }));
  };

  const handleHHAEmailChange = (id, field, value) => {
    setUpdateHHAApis((prev) => ({
      ...prev,
      HHAEmail: prev.HHAEmail.map(
        (item) => (item.id === id ? { ...item, [field]: value } : item) // ✅ Update by ID
      ),
    }));
  };

  // Multi-Select Handler
  const handleModuleSelection = (id, selectedModules) => {
    handleHHAEmailChange(
      id,
      "ModuleId",
      selectedModules.map((moduleId) => ({ id: moduleId }))
    );
  };

  // Function to get available modules for a specific row
  const getAvailableModules = (currentRowId) => {
    const selectedModules = updateHHAApis.HHAEmail?.filter(
      (provider) => provider.id !== currentRowId
    ) // Exclude current row
      ?.flatMap((provider) => provider.ModuleId?.map((mod) => mod.id));

    return modulesList.filter((module) => !selectedModules.includes(module.Id));
  };

  return (
    <div>
      <div className="row mt-3 mb-3 align-items-center">
        <div className="col-auto">
          <h3 className="mb-0 ft-w600 text-dark ft-18">Email Option</h3>
        </div>
        <div className="col-auto">
          <div className="text-end">
            <label className="inline-flex items-center cursor-pointer">
              <input
                autoComplete="off"
                type="checkbox"
                className="sr-only peer"
                checked={updateHHAApis?.IsHHAEmail}
                onChange={handleToggle}
              />
              <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
              <span className="ms-2 text-sm font-medium text-dark">
                {updateHHAApis?.IsHHAEmail ? "Yes" : " No"}
              </span>
            </label>
          </div>
        </div>
      </div>
      {updateHHAApis?.IsHHAEmail && (
        <div className="" id="csvEmail">
          <table className="table table-replicationd-etails">
            <thead>
              <tr>
                <th width="12%" className="py-1 align-middle">
                  {" "}
                  <label htmlFor="basiInput" className="form-label mb-0">
                    Module
                  </label>
                </th>
                <th width="12%" className="py-1 align-middle">
                  {" "}
                  <label htmlFor="basiInput" className="form-label mb-0">
                    SMTP Host
                  </label>
                </th>
                <th width="12%" className="py-1 align-middle">
                  {" "}
                  <label htmlFor="basiInput" className="form-label mb-0">
                    SMTP Port
                  </label>
                </th>
                <th width="12%" className="py-1 align-middle">
                  <label htmlFor="basiInput" className="form-label mb-0">
                    Email Address
                  </label>
                </th>
                <th width="12%" className="py-1 align-middle">
                  {" "}
                  <label htmlFor="basiInput" className="form-label mb-0">
                    Password
                  </label>
                </th>
                <th width="12%" className="py-1 align-middle">
                  {" "}
                  <label htmlFor="basiInput" className="form-label mb-0">
                    SSL/TLS
                  </label>
                </th>
                <th width="9%" className="py-1 text-center" min-width="150px">
                  <button
                    aria-pressed="false"
                    data-target="csvEmailTable"
                    className="showTableBody btn p-0 leading-[0]"
                    type="button"
                    onClick={() => setShowDropdown(showDropdown ? false : true)}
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
            <tbody
              className={`${showDropdown ? "" : "hidden"}`}
              id="csvEmailTable"
            >
              <tr>
                <td className="text-end p-2" colSpan={7}>
                  <button
                    type="button"
                    className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                    onClick={addHHAEmail}
                  >
                    <i className="ri-add-line" /> Add
                  </button>
                </td>
              </tr>
              {updateHHAApis?.HHAEmail?.map((item) => (
                <tr key={item.id}>
                  <td className="w-64 min-w-[250px]">
                    {/* <select
                      {...register(`HHAEmail.${item.id}.ModuleId`)}
                      value={item?.ModuleId ?? ""}
                      onChange={(e) =>
                        handleHHAEmailChange(
                          item.id,
                          "ModuleId",
                          e.target.value
                        )
                      }
                      className="form-select form-select-sm"
                    >
                      <option value="">Select Module</option>
                      {modulesList?.map((moduleItem) => (
                        <option key={moduleItem?.Id} value={moduleItem?.Id}>
                          {moduleItem?.Name}
                        </option>
                      ))}
                    </select> */}

                    <CustomMultiSelect
                      options={getAvailableModules(item.id)?.map((module) => ({
                        value: module.Id,
                        label: module.ModuleName,
                      }))}
                      selectedValues={item.ModuleId?.map((mod) => mod.id)}
                      onChange={(selected) =>
                        handleModuleSelection(item.id, selected)
                      }
                    />
                  </td>
                  <td>
                    <input
                      autoComplete="off"
                      type="text"
                      {...register(`HHAEmail.${item.id}.Host`)}
                      value={item?.Host ?? ""}
                      onChange={(e) =>
                        handleHHAEmailChange(item.id, "Host", e.target.value)
                      }
                      className="form-control form-control-sm w-100 w-100"
                      placeholder="SMTP Host"
                    />
                  </td>
                  <td>
                    <input
                      autoComplete="off"
                      type="text"
                      {...register(`HHAEmail.${item.id}.Port`)}
                      value={item?.Port ?? ""}
                      onChange={(e) =>
                        handleHHAEmailChange(item.id, "Port", e.target.value)
                      }
                      className="form-control form-control-sm w-100 w-100"
                      placeholder="SMTP Port"
                    />
                  </td>
                  <td>
                    <input
                      autoComplete="off"
                      type="text"
                      {...register(`HHAEmail.${item.id}.EmailAddress`)}
                      value={item?.EmailAddress ?? ""}
                      onChange={(e) =>
                        handleHHAEmailChange(
                          item.id,
                          "EmailAddress",
                          e.target.value
                        )
                      }
                      className="form-control form-control-sm w-100 w-100"
                      placeholder="Email Address"
                    />
                  </td>
                  <td>
                    <input
                      autoComplete="off"
                      type="password"
                      {...register(`HHAEmail.${item.id}.Password`)}
                      value={item?.Password ?? ""}
                      onChange={(e) =>
                        handleHHAEmailChange(
                          item.id,
                          "Password",
                          e.target.value
                        )
                      }
                      className="form-control form-control-sm w-100 w-100"
                      placeholder="Password"
                    />
                  </td>
                  <td>
                    <input
                      autoComplete="off"
                      type="text"
                      {...register(`HHAEmail.${item.id}.Encryption`)}
                      value={item?.Encryption ?? ""}
                      onChange={(e) =>
                        handleHHAEmailChange(
                          item.id,
                          "Encryption",
                          e.target.value
                        )
                      }
                      className="form-control form-control-sm w-100 w-100"
                      placeholder="SSL/TLS"
                    />
                  </td>
                  <td className="py-1 text-end">
                    <div className="flex items-center">
                      <button
                        type="button"
                        className="me-2 text-nowrap btn btn-info btn-info-new ft-12 btn-round btn-sm-new green-btn"
                      >
                        <i className="ri-phone-find-line label-icon align-middle me-1"></i>{" "}
                        Test API{" "}
                      </button>
                      <button
                        type="button"
                        className="btn text-nowrap btn-danger ft-12 btn-round btn-sm-new green-btn"
                        onClick={() => removeHHAEmail(item.id)}
                      >
                        <i className="ri-delete-bin-fill label-icon align-middle me-1" />{" "}
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {apiErrors.HHAEmail && (
        <div className="invalid-feedback mt-0 block">{apiErrors.HHAEmail}</div>
      )}
    </div>
  );
}
