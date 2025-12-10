import { useState } from "react";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import CustomMultiSelect from "../../CustomMultiSelect/CustomMultiSelect";
import CustomMultiOfficeSelect from "../../CustomMultiSelect/CustomMultiOfficeSelect";
import { generateId } from "../../../../../../Utility/GenerateId/GenerateId";

export default function AgencyEmail({
  register,
  updateSMTPDetails,
  setUpdateSMTPDetails,
  modulesList,
  apiErrors,
  openModalBtn,
  testApiErr,
  getAvailableOffices,
  setDeleteSmtp,
  DeleteSmtp,
  setDeleteOffices,
  DeleteOffices,
  setDeleteModules,
  DeleteModules,
  updatedRows,
  setUpdatedRows,
  initialSMTPDetails,
}) {
  const [showDropdown, setShowDropdown] = useState(true);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Helper function to compare OtherProvider with initial state
  const areObjectsEqual = (current, initial) => {
    if (!initial) return false;

    const fields = [
      "Host",
      "Port",
      "Username",
      "Password",
      "FromName",
      "FromEmail",
      "Encryption",
      "ClientId",
      "ClientSecret",
      "TenantId",
      "SmtpApiType",
    ];

    for (const field of fields) {
      const currentValue = current[field] ? String(current[field]).trim() : "";
      const initialValue = initial[field] ? String(initial[field]).trim() : "";
      if (currentValue !== initialValue) { 
        return false;
      }
    }

    const currentModuleIds = (current.ModuleId || [])
      .map((mod) => mod.Id)
      .sort();
    const initialModuleIds = (initial.ModuleId || [])
      .map((mod) => mod.Id)
      .sort();
    if (JSON.stringify(currentModuleIds) !== JSON.stringify(initialModuleIds)) { 
      return false;
    }

    const currentOfficeIds = (current.OfficeId || [])
      .map((off) => off.Id)
      .sort();
    const initialOfficeIds = (initial.OfficeId || [])
      .map((off) => off.Id)
      .sort();
    if (JSON.stringify(currentOfficeIds) !== JSON.stringify(initialOfficeIds)) { 
      return false;
    }

    return true;
  };

  const hasRequiredFieldsForTestAPI = (smtp) => {
    if (!smtp) return false;

    const hasFromEmail = !!(smtp.FromEmail && emailRegex.test(smtp.FromEmail));
    const hasOfficeIds =
      Array.isArray(smtp.OfficeId) && smtp.OfficeId.length > 0;
    const hasModuleIds =
      Array.isArray(smtp.ModuleId) && smtp.ModuleId.length > 0;

    if (smtp.SmtpApiType === "API") {
      const hasClientId = !!(smtp.ClientId && smtp.ClientId.trim());
      const hasClientSecret = !!(smtp.ClientSecret && smtp.ClientSecret.trim());
      const hasTenantId = !!(smtp.TenantId && smtp.TenantId.trim());

      return (
        hasFromEmail &&
        hasOfficeIds &&
        hasModuleIds &&
        hasClientId &&
        hasClientSecret &&
        hasTenantId
      );
    }

    const hasHost = !!(smtp.Host && smtp.Host.trim());
    const hasPort = !!(smtp.Port && smtp.Port.trim());
    const hasUsername = !!(smtp.Username && smtp.Username.trim());
    const hasEncryption = !!(smtp.Encryption && smtp.Encryption !== "");

    return (
      hasFromEmail &&
      hasOfficeIds &&
      hasModuleIds &&
      hasHost &&
      hasPort &&
      hasUsername &&
      hasEncryption
    );
  };

  const isTestApiDisabled = (provider) => {
    const requiredFields = hasRequiredFieldsForTestAPI(provider);
    const providerChanges = !areObjectsEqual(
      provider,
      initialSMTPDetails?.OtherProvider?.find((p) => p.id === provider.id)
    );
    const isTested = provider?.Tested;

    return !requiredFields || !providerChanges || isTested;
  };

  const handleToggle = () => {
    setUpdateSMTPDetails((prev) => {
      const newValue = !prev.IsOtherSmtp;
      let additionalDeletes = [];

      if (!newValue && prev.OtherProvider.length > 0) {
        additionalDeletes = prev.OtherProvider.filter((p) => p.Id !== null).map(
          (p) => ({ Id: p.Id })
        );
      }

      setDeleteSmtp((prev) => [...prev, ...additionalDeletes]);

      return {
        ...prev,
        IsOtherSmtp: newValue,
        IsITPSmtp: newValue ? false : prev.IsITPSmtp,
      };
    });
  };

  const addAgencyProvider = () => {
    const newId = generateId();

    setUpdateSMTPDetails((prev) => ({
      ...prev,
      OtherProvider: [
        ...(prev.OtherProvider || []),
        {
          id: newId,
          Id: null,
          Tested: false,
          ModuleId: [],
          OfficeId: [],
          Host: "",
          Port: "",
          Username: "",
          Password: "",
          FromName: "",
          FromEmail: "",
          Encryption: "3",
          SmtpApiType: "SMTP",
          ClientId: "",
          ClientSecret: "",
          TenantId: "",
        },
      ],
    }));
    setUpdatedRows((prev) => ({
      ...prev,
      OtherProvider: new Set([...prev.OtherProvider, newId]),
    }));
  };

  const removeAgencyProvider = (id, dataId) => {
    setUpdateSMTPDetails((prev) => ({
      ...prev,
      OtherProvider: prev.OtherProvider.filter(
        (provider) => provider.id !== id
      ),
    }));
    if (dataId) {
      setDeleteSmtp((prev) => [...prev, { Id: dataId }]);
    }
    setUpdatedRows((prev) => {
      const newOtherProvider = new Set(prev.OtherProvider);
      newOtherProvider.delete(id);
      return { ...prev, OtherProvider: newOtherProvider };
    });
  };

  const handleAgencyProviderChange = (id, field, value) => {
    setUpdateSMTPDetails((prev) => {
      const updatedProviders = prev.OtherProvider.map((provider) => {
        if (provider.id === id) {
          const normalizedValue =
            field === "Port" ? value.replace(/[^0-9]/g, "") : value;
          const updatedProvider = { ...provider, [field]: normalizedValue };

          const initialProvider = initialSMTPDetails?.OtherProvider?.find(
            (p) => p.id === id
          );
          if (provider.Tested && provider.Id && initialProvider) {
            const isSameAsInitial = areObjectsEqual(
              updatedProvider,
              initialProvider
            ); 
            if (!isSameAsInitial) {
              updatedProvider.Tested = false; 
            }
          }

          return updatedProvider;
        }
        return provider;
      });

      const currentProvider = updatedProviders.find((p) => p.id === id);
      const initialProvider = initialSMTPDetails?.OtherProvider?.find(
        (p) => p.id === id
      );

      if (
        initialProvider &&
        areObjectsEqual(currentProvider, initialProvider)
      ) { 
        setUpdatedRows((prev) => {
          const newOtherProvider = new Set(prev.OtherProvider);
          newOtherProvider.delete(id);
          return { ...prev, OtherProvider: newOtherProvider };
        });
      } else { 
        setUpdatedRows((prev) => ({
          ...prev,
          OtherProvider: new Set([...prev.OtherProvider, id]),
        }));
      }

      return { ...prev, OtherProvider: updatedProviders };
    });
  };

  const handleModuleSelection = (
    id,
    selectedModules,
    deletedModules,
    parentId
  ) => {
    if (deletedModules?.length > 0) {
      setDeleteModules((prev) => [
        ...prev,
        ...deletedModules.map((moduleId) => ({
          Id: moduleId,
          ParentId: parentId || id,
        })),
      ]);
    }

    setUpdateSMTPDetails((prev) => {
      const updatedProviders = prev.OtherProvider.map((provider) => {
        if (provider.id === id) {
          const updatedProvider = {
            ...provider,
            ModuleId: selectedModules.map((moduleId) => ({ Id: moduleId })),
          };

          const initialProvider = initialSMTPDetails?.OtherProvider?.find(
            (p) => p.id === id
          );
          if (provider.Tested && provider.Id && initialProvider) {
            const isSameAsInitial = areObjectsEqual(
              updatedProvider,
              initialProvider
            ); 
            if (!isSameAsInitial) {
              updatedProvider.Tested = false; 
            }
          }

          return updatedProvider;
        }
        return provider;
      });

      const currentProvider = updatedProviders.find((p) => p.id === id);
      const initialProvider = initialSMTPDetails?.OtherProvider?.find(
        (p) => p.id === id
      );

      if (
        initialProvider &&
        areObjectsEqual(currentProvider, initialProvider)
      ) { 
        setUpdatedRows((prev) => {
          const newOtherProvider = new Set(prev.OtherProvider);
          newOtherProvider.delete(id);
          return { ...prev, OtherProvider: newOtherProvider };
        });
      } else { 
        setUpdatedRows((prev) => ({
          ...prev,
          OtherProvider: new Set([...prev.OtherProvider, id]),
        }));
      }

      return { ...prev, OtherProvider: updatedProviders };
    });
  };

  const handleOfficesSelection = (
    id,
    selectedOffices,
    deletedOffices,
    parentId
  ) => {
    const currentProvider = updateSMTPDetails.OtherProvider.find(
      (p) => p.id === id
    );
    const selectedModules = currentProvider?.ModuleId || [];
    const filteredModules = selectedModules.filter((mod) => {
      return !updateSMTPDetails.OtherProvider.some(
        (provider) =>
          provider.id !== id &&
          provider.ModuleId?.some((m) => m.Id === mod.Id) &&
          provider.OfficeId?.some((o) => selectedOffices.includes(o.Id))
      );
    });

    if (deletedOffices?.length > 0) {
      setDeleteOffices((prev) => [
        ...prev,
        ...deletedOffices.map((officeId) => ({
          Id: officeId,
          ParentId: parentId || id,
        })),
      ]);
    }

    setUpdateSMTPDetails((prev) => {
      const updatedProviders = prev.OtherProvider.map((provider) => {
        if (provider.id === id) {
          const updatedProvider = {
            ...provider,
            OfficeId: selectedOffices.map((officeId) => ({ Id: officeId })),
            ModuleId: filteredModules,
          };

          const initialProvider = initialSMTPDetails?.OtherProvider?.find(
            (p) => p.id === id
          );
          if (provider.Tested && provider.Id && initialProvider) {
            const isSameAsInitial = areObjectsEqual(
              updatedProvider,
              initialProvider
            ); 
            if (!isSameAsInitial) {
              updatedProvider.Tested = false; 
            }
          }

          return updatedProvider;
        }
        return provider;
      });

      const currentProvider = updatedProviders.find((p) => p.id === id);
      const initialProvider = initialSMTPDetails?.OtherProvider?.find(
        (p) => p.id === id
      );

      if (
        initialProvider &&
        areObjectsEqual(currentProvider, initialProvider)
      ) { 
        setUpdatedRows((prev) => {
          const newOtherProvider = new Set(prev.OtherProvider);
          newOtherProvider.delete(id);
          return { ...prev, OtherProvider: newOtherProvider };
        });
      } else { 
        setUpdatedRows((prev) => ({
          ...prev,
          OtherProvider: new Set([...prev.OtherProvider, id]),
        }));
      }

      return { ...prev, OtherProvider: updatedProviders };
    });
  };

  const getAvailableModules = (currentRowId, currentOfficeIds) => {
    const selectedOfficeModulePairs = updateSMTPDetails.OtherProvider?.filter(
      (provider) => provider.id !== currentRowId
    )
      ?.flatMap((provider) =>
        (provider.OfficeId || [])?.flatMap((office) =>
          (provider.ModuleId || [])?.map((module) => ({
            officeId: office.Id,
            moduleId: module.Id,
          }))
        )
      )
      ?.filter(Boolean);

    return modulesList.filter((module) => {
      return !currentOfficeIds?.some((officeId) =>
        selectedOfficeModulePairs?.some(
          (pair) => pair.officeId === officeId && pair.moduleId === module.Id
        )
      );
    });
  };

  return (
    <div>
      <div className="row mt-4 align-items-center">
        <div className="col-auto">
          <h3 className="mb-0 ft-w600 text-dark ft-18">Agency Email</h3>
        </div>
        <div className="col-auto">
          <label className="inline-flex items-center cursor-pointer">
            <input
              autoComplete="off"
              type="checkbox"
              className="sr-only peer"
              checked={updateSMTPDetails?.IsOtherSmtp}
              onChange={handleToggle}
            />
            <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
            <span className="ms-2 text-sm font-medium text-dark">
              {updateSMTPDetails?.IsOtherSmtp ? "Yes" : "No"}
            </span>
          </label>
        </div>
        {updateSMTPDetails?.IsOtherSmtp && (
          <div className=" col text-end ">
            <button
              type="button"
              className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
              onClick={addAgencyProvider}
            >
              <i className="ri-add-line" /> Add
            </button>
          </div>
        )}
      </div>
      {updateSMTPDetails?.IsOtherSmtp && (
        <div className="mt-3 mb-0 table-responsive">
          {updateSMTPDetails?.OtherProvider?.map((item) => (
            <table key={item.id} className="table table-replicationd-etails">
              <thead>
                <tr>
                  <th width="10%" className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      SMTP API Type <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th width="15%" className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Office <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th width="15%" className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Module <span className="text-red-500">*</span>
                    </label>
                  </th>
                  {item.SmtpApiType === "API" ? (
                    <>
                      <th width="15%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Client ID <span className="text-red-500">*</span>
                        </label>
                      </th>
                      <th width="15%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Client Secret <span className="text-red-500">*</span>
                        </label>
                      </th>
                      <th width="15%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Tenant ID <span className="text-red-500">*</span>
                        </label>
                      </th>
                    </>
                  ) : (
                    <>
                      <th width="15%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Host <span className="text-red-500">*</span>
                        </label>
                      </th>
                      <th width="10%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Port <span className="text-red-500">*</span>
                        </label>
                      </th>
                      <th width="15%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Username <span className="text-red-500">*</span>
                        </label>
                      </th>
                      <th width="15%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Password <span className="text-red-500">*</span>
                        </label>
                      </th>
                      <th width="8%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Encryption <span className="text-red-500">*</span>
                        </label>
                      </th>
                    </>
                  )}

                  <th width="15%" className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      From Name <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th width="15%" className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      From Email <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th width="10%" className="py-1 text-center">
                    <button
                      aria-pressed="false"
                      data-target="smtpTableAgency"
                      className="showTableBody btn p-0 leading-[0]"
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
              <tbody
                className={`${showDropdown ? "" : "hidden"}`}
                id="smtpTableAgency"
              >
                <tr>
                  <td className="p-2">
                    <div className="d-flex flex-column gap-1">
                      <select
                        className="form-select form-select-sm min-w-[150px]"
                        value={item.SmtpApiType || "SMTP"}
                        onChange={(e) =>
                          handleAgencyProviderChange(
                            item.id,
                            "SmtpApiType",
                            e.target.value
                          )
                        }
                      >
                        <option value="SMTP">SMTP</option>
                        <option value="API">Microsoft API</option>
                      </select>
                    </div>
                  </td>
                  <td className="p-2">
                    <div className="select2-new">
                      <div className="select2-new min-w-[150px]">
                        <CustomMultiOfficeSelect
                          options={getAvailableOffices()?.map((office) => ({
                            value: office.Id,
                            label: office.OfficeName,
                          }))}
                          selectedValues={
                            item.OfficeId
                              ? item.OfficeId.map((office) => office.Id)
                              : []
                          }
                          onChange={(selected) =>
                            handleOfficesSelection(
                              item.id,
                              selected,
                              [],
                              item.Id
                            )
                          }
                          onDelete={(deleted) => {
                            item.Id &&
                              handleOfficesSelection(
                                item.id,
                                item.OfficeId?.map((o) => o.Id) || [],
                                deleted,
                                item.Id
                              );
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-2">
                    <div className="select2-new min-w-[150px]">
                      <CustomMultiSelect
                        options={getAvailableModules(
                          item.id,
                          item?.OfficeId?.map((o) => o?.Id)
                        )?.map((module) => ({
                          value: module.Id,
                          label: module.ModuleName,
                        }))}
                        selectedValues={item.ModuleId?.map((mod) => mod.Id)}
                        onChange={(selected) =>
                          handleModuleSelection(item.id, selected, [])
                        }
                        onDelete={(deleted) => {
                          item.Id &&
                            handleModuleSelection(
                              item.id,
                              item.ModuleId?.map((m) => m.Id) || [],
                              deleted,
                              item.Id
                            );
                        }}
                      />
                    </div>
                  </td>
                  {item.SmtpApiType === "API" ? (
                    <>
                      <td>
                        <input
                          autoComplete="off"
                          type="text"
                          className="form-control form-control-sm min-w-[150px]"
                          value={item.ClientId || ""}
                          onChange={(e) =>
                            handleAgencyProviderChange(
                              item.id,
                              "ClientId",
                              e.target.value
                            )
                          }
                          placeholder="Client ID"
                        />
                      </td>
                      <td>
                        <input
                          type="password"
                          className="form-control form-control-sm min-w-[150px]"
                          placeholder="Client Secret"
                          value={item.ClientSecret || ""}
                          onChange={(e) =>
                            handleAgencyProviderChange(
                              item.id,
                              "ClientSecret",
                              e.target.value
                            )
                          }
                        />
                      </td>

                      <td>
                        <input
                          autoComplete="off"
                          type="password"
                          className="form-control form-control-sm min-w-[150px]"
                          value={item.TenantId || ""}
                          onChange={(e) =>
                            handleAgencyProviderChange(
                              item.id,
                              "TenantId",
                              e.target.value
                            )
                          }
                          placeholder="Tenant ID"
                        />
                      </td>
                    </>
                  ) : (
                    <>
                      <td>
                        <input
                          autoComplete="off"
                          type="text"
                          className="form-control form-control-sm min-w-[150px]"
                          value={item.Host || ""}
                          onChange={(e) =>
                            handleAgencyProviderChange(
                              item.id,
                              "Host",
                              e.target.value
                            )
                          }
                          placeholder="Host"
                        />
                      </td>
                      <td>
                        <input
                          autoComplete="off"
                          type="text"
                          className="form-control form-control-sm min-w-[150px]"
                          value={item.Port || ""}
                          onChange={(e) =>
                            handleAgencyProviderChange(
                              item.id,
                              "Port",
                              e.target.value.replace(/[^0-9]/g, "")
                            )
                          }
                          placeholder="Port"
                          maxLength={5}
                        />
                      </td>
                      <td>
                        <input
                          autoComplete="off"
                          type="text"
                          className="form-control form-control-sm min-w-[150px]"
                          value={item.Username || ""}
                          onChange={(e) =>
                            handleAgencyProviderChange(
                              item.id,
                              "Username",
                              e.target.value
                            )
                          }
                          placeholder="Username"
                        />
                      </td>
                      <td>
                        <input
                          type="password"
                          className="form-control form-control-sm min-w-[150px]"
                          placeholder="Password"
                          value={item.Password || ""}
                          onChange={(e) =>
                            handleAgencyProviderChange(
                              item.id,
                              "Password",
                              e.target.value
                            )
                          }
                        />
                      </td>
                      <td>
                        <select
                          className="form-select form-select-sm min-w-[150px]"
                          value={item.Encryption || ""}
                          onChange={(e) =>
                            handleAgencyProviderChange(
                              item.id,
                              "Encryption",
                              e.target.value
                            )
                          }
                        >
                          <option value="3">None</option>
                          <option value="1">SSL</option>
                          <option value="2">TLS</option>
                        </select>
                      </td>
                    </>
                  )}

                  <td className="p-2">
                    <input
                      autoComplete="off"
                      {...register(`OtherProvider.${item.id}.FromName`)}
                      type="text"
                      value={item.FromName ?? ""}
                      onChange={(e) =>
                        handleAgencyProviderChange(
                          item.id,
                          "FromName",
                          e.target.value
                        )
                      }
                      className="form-control form-control-sm min-w-[150px]"
                      placeholder="From Name"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      autoComplete="off"
                      {...register(`OtherProvider.${item.id}.FromEmail`)}
                      type="text"
                      value={item.FromEmail ?? ""}
                      onChange={(e) =>
                        handleAgencyProviderChange(
                          item.id,
                          "FromEmail",
                          e.target.value
                        )
                      }
                      className="form-control form-control-sm min-w-[150px]"
                      placeholder="From Email"
                    />
                  </td>
                  <td className="text-end p-2">
                    <div className="flex justify-end gap-2 items-center">
                      <button
                        type="button"
                        className="btn btn-info  btn-sm "
                        onClick={() => openModalBtn("Agency", item)}
                        data-bs-toggle="modal"
                        data-bs-target="#test-smtp-api-modal"
                        disabled={isTestApiDisabled(item)}
                        data-tooltip="Test API"
                      >
                        <i className="ri-phone-find-line label-icon align-middle "></i>
                      </button>
                      <button
                        type="button"
                        data-tooltip="Delete"
                        className="btn btn-sm btn-danger green-btn"
                        onClick={() => removeAgencyProvider(item.id, item?.Id)}
                      >
                        <i className="ri-delete-bin-fill label-icon align-middle" />
                      </button>
                    </div>
                    {testApiErr[item?.id] && (
                      <p className="text-nowrap mt-2 text-danger">
                        {testApiErr[item?.id]}
                      </p>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          ))}
        </div>
      )}
      {apiErrors.OtherProvider && (
        <p className="">
          <div className="invalid-feedback block">
            {apiErrors.OtherProvider}
          </div>
        </p>
      )}
    </div>
  );
}
