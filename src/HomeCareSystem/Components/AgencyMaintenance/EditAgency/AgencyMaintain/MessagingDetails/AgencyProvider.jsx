import { useEffect, useState } from "react";
import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiDeleteBin5Line,
} from "react-icons/ri";
import CustomMultiSelect from "../../CustomMultiSelect/CustomMultiSelect";
import { phoneCarriers } from "../../../../../../Redux/Thunks/SetupThunks/PhoneCarrierThunks";
import { useDispatch, useSelector } from "react-redux";
import { EncryptData } from "../../../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../../../Utility/EncryptDecryptData/SafeDecrypt";
import CustomMultiOfficeSelect from "../../CustomMultiSelect/CustomMultiOfficeSelect";
import { clearError } from "../../../../../../Redux/Slices/ApiStatusSlice";
import formatPhoneNumber from "../../../../../../Utility/FormatUSNumber/FormatUSNumber";
import { generateId } from "../../../../../../Utility/GenerateId/GenerateId";

export default function AgencyProvider({
  register,
  updateMessageDetails,
  setUpdateMessageDetails,
  modulesList,
  apiErrors,
  handleOtherProviderTestAPIData,
  getAvailableOffices,
  setDeleteMessages,
  initialMessageDetails,
  setDeleteOffices,
  setDeleteModules,
  watch,
}) {
  const dispatch = useDispatch();
  const listingData = useSelector((state) => state.phoneCarriers.phoneCarrier);
  const [showDropdown, setShowDropdown] = useState(true);
  const [testApiErr, setTestApiErr] = useState({});

  const handleToggle = () => {
    dispatch(clearError());
    setUpdateMessageDetails((prev) => {
      const newValue = !prev.isOtherProvider;
      return {
        ...prev,
        isOtherProvider: newValue,
        isITPProvider: newValue ? false : prev.isITPProvider,
      };
    });
  };

  const addAgencyProvider = () => {
    const newProviderId = generateId();
    setUpdateMessageDetails((prev) => ({
      ...prev,
      OtherProvider: [
        ...(prev.OtherProvider || []),
        {
          id: newProviderId,
          Id: null,
          Tested: false,
          ModuleId: [],
          OfficeId: [],
          SenderPhoneNumber: "",
          APIKey: "",
          APISecret: "",
          PhoneCarrierId: "",
        },
      ],
    }));
  };

  const removeAgencyProvider = (id, dataId) => {
    setUpdateMessageDetails((prev) => ({
      ...prev,
      OtherProvider: prev.OtherProvider.filter(
        (provider) => provider.id !== id
      ),
    }));
    if (dataId) {
      setDeleteMessages((prev) => [...prev, { Id: dataId }]);
    }
  };

  // Helper: Array comparison (order-insensitive)
  const arraysEqual = (arr1 = [], arr2 = []) => {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) return false;
    if (arr1.length !== arr2.length) return false;
    const sorted1 = [...arr1].sort();
    const sorted2 = [...arr2].sort();
    return sorted1.every((v, i) => v === sorted2[i]);
  };

  // Helper: Normalize phone number safely
  const normalizePhone = (num) => formatPhoneNumber(num || "");

  // Provider change helper
  const providerChanged = (provider, initialProvider) => {
    if (!initialProvider) return false;

    const checks = [
      !arraysEqual(
        provider.ModuleId?.map((m) => m.Id) || [],
        initialProvider.ModuleId?.map((m) => m.Id) || []
      ),
      !arraysEqual(
        provider.OfficeId?.map((o) => o.Id) || [],
        initialProvider.OfficeId?.map((o) => o.Id) || []
      ),
      normalizePhone(provider.SenderPhoneNumber) !==
        normalizePhone(initialProvider.SenderPhoneNumber),
      provider.PhoneCarrierId !== initialProvider.PhoneCarrierId,
      (provider.APIKey || "") !== (initialProvider.APIKey || ""),
      (provider.APISecret || "") !== (initialProvider.APISecret || ""),
    ];

    return checks.some(Boolean);
  };

  const handleAgencyProviderChange = (id, field, value) => {
    setUpdateMessageDetails((prev) => {
      const updatedProviders = prev.OtherProvider.map((provider) => {
        if (provider.id === id) {
          const normalizedValue =
            field === "SenderPhoneNumber" && value
              ? formatPhoneNumber(value)
              : value;
          return { ...provider, [field]: normalizedValue };
        }
        return provider;
      });

      // Calculate if changed after update
      const updatedProvider = updatedProviders.find((p) => p.id === id);
      const initialProvider = initialMessageDetails?.OtherProvider?.find(
        (p) => p.id === id
      );
      const isModified = providerChanged(updatedProvider, initialProvider);

      // Update Tested if existing provider
      let finalProviders = updatedProviders;
      if (updatedProvider.Id) {
        const needsTest = isModified;
        if (updatedProvider.Tested !== needsTest) {
          const idx = finalProviders.findIndex((p) => p.id === id);
          finalProviders[idx] = { ...updatedProvider, Tested: needsTest };
        }
      }

      return {
        ...prev,
        OtherProvider: finalProviders,
      };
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
          ParentId: parentId,
        })),
      ]);
    }

    handleAgencyProviderChange(
      id,
      "ModuleId",
      selectedModules.map((moduleId) => ({ Id: moduleId }))
    );
  };

  const handleOfficesSelection = (
    id,
    selectedOffices,
    deletedOffices,
    parentId
  ) => {
    const currentProvider = updateMessageDetails.OtherProvider.find(
      (p) => p.id === id
    );
    const selectedModules = currentProvider?.ModuleId || [];
    const filteredModules = selectedModules.filter((mod) => {
      return !updateMessageDetails.OtherProvider.some(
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
          ParentId: parentId,
        })),
      ]);
    }

    setUpdateMessageDetails((prev) => {
      const updatedProviders = prev.OtherProvider.map((provider) =>
        provider.id === id
          ? {
              ...provider,
              OfficeId: selectedOffices.map((officeId) => ({ Id: officeId })),
              ModuleId: filteredModules,
            }
          : provider
      );

      // Calculate if changed after update
      const updatedProvider = updatedProviders.find((p) => p.id === id);
      const initialProvider = initialMessageDetails?.OtherProvider?.find(
        (p) => p.id === id
      );
      const isModified = providerChanged(updatedProvider, initialProvider);

      // Update Tested if existing provider
      let finalProviders = updatedProviders;
      if (updatedProvider.Id) {
        const needsTest = isModified;
        if (updatedProvider.Tested !== needsTest) {
          const idx = finalProviders.findIndex((p) => p.id === id);
          finalProviders[idx] = { ...updatedProvider, Tested: needsTest };
        }
      }

      return {
        ...prev,
        OtherProvider: finalProviders,
      };
    });
  };

  const getAvailableModules = (currentRowId, currentOfficeIds) => {
    const selectedOfficeModulePairs =
      updateMessageDetails.OtherProvider?.filter(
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

  const phoneCarrierListing = async () => {
    dispatch(phoneCarriers()).unwrap();
  };

  useEffect(() => {
    phoneCarrierListing();
  }, []);

  const hasProviderChanges = (provider) => {
    if (!provider) return false;

    // New provider (Id is null or undefined) has changes if not empty
    if (provider.Id === null || provider.Id === undefined) {
      const isEmpty =
        (!provider.ModuleId || provider.ModuleId.length === 0) &&
        (!provider.OfficeId || provider.OfficeId.length === 0) &&
        (!provider.SenderPhoneNumber ||
          provider.SenderPhoneNumber.trim() === "") &&
        (!provider.PhoneCarrierId || provider.PhoneCarrierId === "") &&
        (!provider.APIKey || provider.APIKey.trim() === "");
      return !isEmpty;
    }

    // Existing provider - check actual diff
    const initialProvider = initialMessageDetails?.OtherProvider?.find(
      (p) => p.id === provider.id
    );
    return providerChanged(provider, initialProvider);
  };

  // Require all fields per row for Test API
  const hasRequiredFieldsForTestAPI = (provider) => {
    if (!provider) return false;

    const hasCarrier = !!provider.PhoneCarrierId;
    const hasSenderPhone = !!(
      provider.SenderPhoneNumber && provider.SenderPhoneNumber.trim()
    );
    const hasAPIKey = !!provider.APIKey?.trim();

    const hasOffices = !!(provider.OfficeId?.length > 0);
    const hasModules = !!(provider.ModuleId?.length > 0);

    return (
      hasCarrier && hasSenderPhone && hasAPIKey && hasOffices && hasModules
    );
  };

  const isTestApiDisabled = (provider) => {
    const requiredFields = hasRequiredFieldsForTestAPI(provider);
    const providerChanges = hasProviderChanges(provider);

    return !requiredFields || !providerChanges;
  };

  const openModalBtn = (type, data) => {
    const processValue = (val) => {
      if (!val) return "";
      const lastEqualIndex = val?.lastIndexOf("=");
      const encryptedPart =
        lastEqualIndex !== -1 ? val?.slice(0, lastEqualIndex + 1) : val;
      const appendedPart =
        lastEqualIndex !== -1 ? val?.slice(lastEqualIndex + 1) : "";
      return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
    };

    let updateData = {
      ...data,
      ...(type === "Multiple" && {
        APISecret:
          !data.APISecret && updateMessageDetails?.OtherProvider?.[0]?.APISecret
            ? updateMessageDetails?.OtherProvider?.[0]?.APISecret
            : data.APISecret,
        APIKey:
          !data.APIKey && updateMessageDetails?.OtherProvider?.[0]?.APIKey
            ? updateMessageDetails?.OtherProvider?.[0]?.APIKey
            : data.APIKey,
        PhoneCarrierId:
          !data.PhoneCarrierId &&
          updateMessageDetails?.OtherProvider?.[0]?.PhoneCarrierId
            ? updateMessageDetails?.OtherProvider?.[0]?.PhoneCarrierId
            : data.PhoneCarrierId,
      }),
    };

    if (updateData?.APIKey) {
      updateData.APIKey = processValue(updateData.APIKey);
    }

    if (updateData?.APISecret) {
      updateData.APISecret = processValue(updateData.APISecret);
    }

    // Validation requires all fields filled (no inheritance for enable)
    if (!hasRequiredFieldsForTestAPI(data)) {
      setTestApiErr((prev) => ({
        ...prev,
        [data.id]: "All required fields must be filled",
      }));
      return;
    }

    if (!hasProviderChanges(data)) {
      setTestApiErr((prev) => ({
        ...prev,
        [data.id]: "No changes to test",
      }));
      return;
    }

    handleOtherProviderTestAPIData(updateData);
    setTestApiErr((prev) => ({ ...prev, [data.id]: "" }));
  };

  return (
    <div>
      <div className="row align-items-center">
        <div className="col-auto">
          <h3 className="mb-0 ft-w600 text-dark ft-18">Agency Provider</h3>
        </div>
        <div className="col-auto">
          <label className="inline-flex items-center cursor-pointer">
            <input
              autoComplete="off"
              type="checkbox"
              className="sr-only peer"
              checked={updateMessageDetails?.isOtherProvider}
              onChange={handleToggle}
            />
            <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
            <span className="ms-2 text-sm font-medium text-dark">
              {updateMessageDetails?.isOtherProvider ? "Yes" : "No"}
            </span>
          </label>
        </div>
      </div>

      {updateMessageDetails?.isOtherProvider && (
        <div className="accordion-body pt-3 px-0" id="AgencyProvider">
          <div className="table-responsive">
            <table className="table table-replicationd-etails">
              <thead>
                <tr>
                  <th className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Office <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Module <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Carrier <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Sender Number <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      API Key <span className="text-red-500">*</span>
                    </label>
                  </th>
                  <th className="py-1 align-middle">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      API Secret
                    </label>
                  </th>
                  <th
                    className="py-1 text-center"
                    width="150px"
                    min-width="150px"
                  >
                    <button
                      aria-pressed="false"
                      data-target="messageAgencyTable"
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
                id="messageAgencyTable"
              >
                <tr>
                  <td className="text-end p-2" colSpan={7}>
                    <button
                      type="button"
                      className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                      onClick={addAgencyProvider}
                    >
                      <i className="ri-add-line" /> Add
                    </button>
                  </td>
                </tr>
                {updateMessageDetails?.OtherProvider?.map((item, index) => (
                  <tr key={item.id}>
                    <td>
                      <div className="select2-new">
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
                            handleOfficesSelection(item.id, selected, [])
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
                    </td>
                    <td>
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
                        placeholder="Select Modules"
                      />
                    </td>
                    <td className="align-middle">
                      <select
                        className="form-select form-select-sm"
                        aria-label="Carrier select"
                        id={`carrier-${item.id}`}
                        value={item.PhoneCarrierId || ""}
                        onChange={(e) => {
                          const newCarrier = e.target.value;
                          const oldCarrier = item.PhoneCarrierId;
                          if (newCarrier != oldCarrier) {
                            handleAgencyProviderChange(
                              item.id,
                              "PhoneCarrierId",
                              newCarrier
                            );
                            handleAgencyProviderChange(
                              item.id,
                              "SenderPhoneNumber",
                              ""
                            );
                            handleAgencyProviderChange(item.id, "APIKey", "");
                            handleAgencyProviderChange(
                              item.id,
                              "APISecret",
                              ""
                            );
                          } else {
                            handleAgencyProviderChange(
                              item.id,
                              "PhoneCarrierId",
                              newCarrier
                            );
                          }
                        }}
                      >
                        <option value="">Select Carrier</option>
                        {listingData?.data?.map((carrierItem) => (
                          <option key={carrierItem.Id} value={carrierItem.Id}>
                            {carrierItem.CarrierName}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="align-middle">
                      <input
                        autoComplete="off"
                        type="text"
                        value={formatPhoneNumber(item?.SenderPhoneNumber) || ""}
                        onChange={(e) =>
                          handleAgencyProviderChange(
                            item.id,
                            "SenderPhoneNumber",
                            formatPhoneNumber(e.target.value)
                          )
                        }
                        className="form-control form-control-sm w-100"
                        placeholder="Phone Number"
                        maxLength={14}
                      />
                    </td>
                    <td className="align-middle">
                      <input
                        autoComplete="off"
                        type="password"
                        value={item?.APIKey || ""}
                        onChange={(e) =>
                          handleAgencyProviderChange(
                            item.id,
                            "APIKey",
                            e.target.value
                          )
                        }
                        className="form-control form-control-sm w-100"
                        placeholder="API Key"
                      />
                    </td>
                    <td className="align-middle">
                      <input
                        autoComplete="off"
                        type="password"
                        value={item?.APISecret || ""}
                        onChange={(e) =>
                          handleAgencyProviderChange(
                            item.id,
                            "APISecret",
                            e.target.value
                          )
                        }
                        className="form-control form-control-sm w-100"
                        placeholder="API Secret"
                      />
                    </td>
                    <td className="text-end">
                      <div className="flex flex-col justify-end items-end gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => openModalBtn("Multiple", item)}
                            className=" text-nowrap btn btn-info btn-info-new ft-12 btn-round btn-sm-new green-btn"
                            data-bs-toggle="modal"
                            data-bs-target="#test-api-modal"
                            disabled={isTestApiDisabled(item)}
                          >
                            <i className="ri-phone-find-line label-icon align-middle me-1"></i>{" "}
                            Test API
                          </button>
                          <sup className="text-red-500 text-sm">*</sup>
                        </div>
                        <button
                          type="button"
                          className="btn text-nowrap btn-danger ft-12 btn-round btn-sm-new green-btn inline-flex items-center gap-2"
                          onClick={() =>
                            removeAgencyProvider(item.id, item?.Id)
                          }
                        >
                          <RiDeleteBin5Line className="inline" />{" "}
                          <span>Remove</span>
                        </button>
                      </div>
                      {testApiErr[item?.id] && (
                        <p className="text-nowrap mt-2 text-danger">
                          {testApiErr[item?.id]}
                        </p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {apiErrors.OtherProvider && (
        <p>
          <div className="invalid-feedback block">
            {apiErrors.OtherProvider}
          </div>
        </p>
      )}
    </div>
  );
}
