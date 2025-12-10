import { useEffect, useState, useMemo } from "react";
import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiDeleteBin5Line,
} from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import AgencyProvider from "./AgencyProvider";
import formatPhoneNumber from "../../../../../../Utility/FormatUSNumber/FormatUSNumber";
import CustomMultiSelect from "../../CustomMultiSelect/CustomMultiSelect";
import Loader from "../../../../../../Utility/Loader/Loader";
import {
  agencyMessageAddUpdate,
  agencyMessageDetails,
} from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/MessageDetailsThunks";
import AgencyProviderTestAPI from "./Modal/AgencyProviderTestAPI";
import { EncryptData } from "../../../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../../../Utility/EncryptDecryptData/SafeDecrypt";
import CustomMultiOfficeSelect from "../../CustomMultiSelect/CustomMultiOfficeSelect";
import { agencyHHAOffices } from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/HHAOfficesThunks";
import { clearError } from "../../../../../../Redux/Slices/ApiStatusSlice";
import { generateId } from "../../../../../../Utility/GenerateId/GenerateId";
import ReusableButton from "../../../../../../Utility/GloballyButton/ReusableButton";

export default function MessagingDetails({ modulesList, activeTab }) {
  const { register, handleSubmit, watch, reset } = useForm();
  const [showDropdown, setShowDropdown] = useState(true);
  const [DeleteMessages, setDeleteMessages] = useState([]);
  const [initialMessageDetails, setInitialMessageDetails] = useState(null);
  const [deleteOffices, setDeleteOffices] = useState([]);
  const [deleteModules, setDeleteModules] = useState([]);
  const AgencyId = useParams()?.id;
  const dispatch = useDispatch();
  const { messageDetails, loading } = useSelector((state) => state.AgencyTab);
  const apiErrors = useSelector(
    (state) => state.apiStatus.error?.[`updateMessageDetails-${AgencyId}`] || {}
  );
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.[`updateMessageDetails-${AgencyId}`]
  );
  const listingData = useSelector((state) => state.phoneCarriers.phoneCarrier);
  const [updateMessageDetails, setUpdateMessageDetails] = useState({});
  const [sendTestAPIData, setSendTestAPIData] = useState({});

  const getAgencyId = async () => {
    dispatch(agencyMessageDetails(AgencyId)).unwrap();
  };

  useEffect(() => {
    getAgencyId();
  }, [AgencyId]);

  const officeList = useSelector((state) => state.AgencyTab.offices);

  const HHAOffices = async () => {
    dispatch(agencyHHAOffices(AgencyId));
  };

  useEffect(() => {
    HHAOffices();
  }, []);

  useEffect(() => {
    if (messageDetails) {
      const newDetails = {
        ...messageDetails,
        ITPProvider:
          messageDetails?.ITPProvider?.length > 0
            ? messageDetails?.ITPProvider.map((provider) => ({
                ...provider,
                id: provider.id || generateId(),
              }))
            : [
                {
                  id: generateId(),
                  Id: null,
                  ModuleId: [],
                  OfficeId: [],
                  SenderPhoneNumber: "",
                  PhoneCarrierId: "",
                },
              ],
        OtherProvider:
          messageDetails?.OtherProvider?.length > 0
            ? messageDetails?.OtherProvider.map((provider) => ({
                ...provider,
                id: provider.id || generateId(),
                Tested: provider?.Id ? true : false,
              }))
            : [
                {
                  id: generateId(),
                  Id: null,
                  ModuleId: [],
                  OfficeId: [],
                  SenderPhoneNumber: "",
                  PhoneCarrierId: "",
                  APIKey: "",
                  Tested: false,
                  APISecret: "",
                },
              ],
      };
      setUpdateMessageDetails(newDetails);
      setInitialMessageDetails(newDetails);
      reset(newDetails);
    }
  }, [messageDetails]);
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

  // Empty checks
  const isEmptyITPProvider = (provider) => {
    return (
      (!provider.ModuleId || provider.ModuleId.length === 0) &&
      (!provider.OfficeId || provider.OfficeId.length === 0) &&
      (!provider.SenderPhoneNumber ||
        provider.SenderPhoneNumber.trim() === "") &&
      (!provider.PhoneCarrierId || provider.PhoneCarrierId === "")
    );
  };

  const isEmptyOtherProvider = (provider) => {
    return (
      (!provider.ModuleId || provider.ModuleId.length === 0) &&
      (!provider.OfficeId || provider.OfficeId.length === 0) &&
      (!provider.SenderPhoneNumber ||
        provider.SenderPhoneNumber.trim() === "") &&
      (!provider.PhoneCarrierId || provider.PhoneCarrierId === "") &&
      (!provider.APIKey || provider.APIKey.trim() === "")
    );
  };

  // Common field comparison helper (ITP / Other)
  const providerChanged = (provider, initialProvider, type) => {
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
    ];

    if (type === "Other") {
      checks.push((provider.APIKey || "") !== (initialProvider.APIKey || ""));
    }

    // 👉 New validation: ensure ModuleId and OfficeId are not empty
    const hasValidData =
      (provider.ModuleId?.length || 0) > 0 &&
      (provider.OfficeId?.length || 0) > 0;

    // Return true only if there are changes AND data is valid
    return hasValidData && checks.some(Boolean);
  };

  const hasChanges = useMemo(() => {
   
    if (!initialMessageDetails) return false;

    // Check ITP Provider changes
    const hasITPChanges =
      updateMessageDetails?.isITPProvider &&
      updateMessageDetails?.ITPProvider?.some((provider) => {
        const initialProvider = initialMessageDetails?.ITPProvider?.find(
          (p) => p.id === provider.id
        ); 
        const isNew = !initialProvider; 
        const changed = providerChanged(provider, initialProvider, "ITP"); 
        return isNew ? !isEmptyITPProvider(provider) : changed;
      });

    // Check Other Provider changes
    const hasOtherChanges =
      updateMessageDetails?.isOtherProvider &&
      updateMessageDetails?.OtherProvider?.some((provider) => {
        const initialProvider = initialMessageDetails?.OtherProvider?.find(
          (p) => p.id === provider.id
        );
        const isNew = !initialProvider;
        const changed = providerChanged(provider, initialProvider, "Other");
        return isNew ? !isEmptyOtherProvider(provider) : changed;
      });
    
    return (
      hasITPChanges ||
      hasOtherChanges ||
      DeleteMessages.length > 0 ||
      deleteOffices.length > 0 ||
      deleteModules.length > 0 ||
      updateMessageDetails?.isITPProvider !==
        initialMessageDetails?.isITPProvider ||
      updateMessageDetails?.isOtherProvider !==
        initialMessageDetails?.isOtherProvider
    );
  }, [
    updateMessageDetails,
    DeleteMessages,
    deleteOffices,
    deleteModules,
    initialMessageDetails,
  ]);

  const handleToggle = () => {
    dispatch(clearError());
    setUpdateMessageDetails((prev) => {
      const newValue = !prev.isITPProvider;
      return {
        ...prev,
        isITPProvider: newValue,
        isOtherProvider: newValue ? false : prev.isOtherProvider,
      };
    });
  };

  const addITPProvider = () => {
    setUpdateMessageDetails((prev) => ({
      ...prev,
      ITPProvider: [
        ...prev.ITPProvider,
        {
          id: generateId(),
          Id: null,
          ModuleId: [],
          OfficeId: [],
          SenderPhoneNumber: "",
          PhoneCarrierId: prev.ITPProvider?.[0]?.PhoneCarrierId || "",
        },
      ],
    }));
  };

  const removeITPProvider = (Id, dataId) => {
    setUpdateMessageDetails((prev) => ({
      ...prev,
      ITPProvider: prev.ITPProvider.filter((provider) => provider.id !== Id),
    }));

    if (dataId) {
      setDeleteMessages((prev) => [...prev, { Id: dataId }]);
    }
  };

  const handleITPProviderChange = (id, field, value) => {
    setUpdateMessageDetails((prev) => {
      const updatedProviders = prev.ITPProvider.map((provider) => {
        if (provider.id === id) {
          const normalizedValue =
            field === "SenderPhoneNumber" && value
              ? formatPhoneNumber(value)
              : value;
          return { ...provider, [field]: normalizedValue };
        }
        return provider;
      });

      // No Tested logic for ITP

      return {
        ...prev,
        ITPProvider: updatedProviders,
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

    handleITPProviderChange(
      id,
      "ModuleId",
      selectedModules.map((moduleId) => ({ Id: moduleId }))
    );
  };

  const getAvailableModules = (currentRowId, currentOfficeIds) => {
    const selectedOfficeModulePairs = updateMessageDetails.ITPProvider?.filter(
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

  const handleOfficesSelection = (
    id,
    selectedOffices,
    deletedOffices,
    parentId
  ) => {
    const currentProvider = updateMessageDetails.ITPProvider.find(
      (p) => p.id === id
    );
    const selectedModules = currentProvider?.ModuleId || [];
    const filteredModules = selectedModules.filter((mod) => {
      return !updateMessageDetails.ITPProvider.some(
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
      const updatedProviders = prev.ITPProvider.map((provider) =>
        provider.id === id
          ? {
              ...provider,
              OfficeId: selectedOffices.map((officeId) => ({ Id: officeId })),
              ModuleId: filteredModules,
            }
          : provider
      );

      return {
        ...prev,
        ITPProvider: updatedProviders,
      };
    });
  };

  const getAvailableOffices = () => {
    return officeList || [];
  };

  // Helper for ITP changes in submit
  const isITPChanged = (provider) => {
    const initialProvider = initialMessageDetails?.ITPProvider?.find(
      (p) => p.id === provider.id
    );
    if (!initialProvider) return !isEmptyITPProvider(provider); // New non-empty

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
    ];

    return checks.some(Boolean);
  };

  const onSubmit = async () => {
    const newProviders =
      updateMessageDetails?.ITPProvider?.filter(
        (provider) => provider.Id === null && !isEmptyITPProvider(provider)
      ) || [];
    const updatedProviders =
      updateMessageDetails?.ITPProvider?.filter(
        (provider) => provider.Id !== null && isITPChanged(provider)
      ) || [];
    const newOtherProviders =
      updateMessageDetails?.OtherProvider?.filter(
        (provider) => provider.Id === null && !isEmptyOtherProvider(provider)
      ) || [];
    const updatedOtherProviders =
      updateMessageDetails?.OtherProvider?.filter(
        (provider) =>
          provider.Id !== null &&
          providerChanged(
            provider,
            initialMessageDetails?.OtherProvider?.find(
              (p) => p.id === provider.id
            ),
            "Other"
          )
      ) || [];

    // Helper function for encryption/decryption
    const processProviderData = (provider) => {
      const { APIKey = "", APISecret = "" } = provider;

      const handleEncrypt = (value) => {
        const lastEqual = value?.lastIndexOf("=");
        const encryptedPart =
          lastEqual !== -1 ? value?.slice(0, lastEqual + 1) : value;
        const appended = lastEqual !== -1 ? value?.slice(lastEqual + 1) : "";
        const decrypted = SafeDecrypt(encryptedPart);
        return EncryptData((decrypted + appended)?.trim());
      }; 
      return {
        Id: provider.Id || null,
        PhoneCarrierId: provider.PhoneCarrierId,
        APIKey: handleEncrypt(APIKey),
        APISecret: APISecret ? handleEncrypt(APISecret) : "",
        ModuleId: provider.ModuleId,
        OfficeId: provider.OfficeId,
        SenderPhoneNumber: provider.SenderPhoneNumber?.trim().replace(
          /\D/g,
          ""
        ),
      };
    };

    const payload = {
      isITPProvider: updateMessageDetails?.isITPProvider || false,
      ITPProvider: updateMessageDetails?.isITPProvider
        ? [
            ...newProviders.map((itp) => ({
              Id: null,
              ModuleId: itp.ModuleId,
              OfficeId: itp.OfficeId,
              SenderPhoneNumber: itp.SenderPhoneNumber?.trim().replace(
                /\D/g,
                ""
              ),
              PhoneCarrierId: itp.PhoneCarrierId,
            })),
            ...updatedProviders.map((itp) => ({
              Id: itp.Id,
              ModuleId: itp.ModuleId,
              OfficeId: itp.OfficeId,
              SenderPhoneNumber: itp.SenderPhoneNumber?.trim().replace(
                /\D/g,
                ""
              ),
              PhoneCarrierId: itp.PhoneCarrierId,
            })),
          ]
        : [],
      isOtherProvider: updateMessageDetails?.isOtherProvider || false,
      OtherProvider: updateMessageDetails?.isOtherProvider
        ? [
            ...newOtherProviders.map(processProviderData),
            ...updatedOtherProviders.map(processProviderData),
          ]
        : [],
      DeleteMessagesRow: DeleteMessages,
      DeleteOffices: deleteOffices,
      DeleteModules: deleteModules,
    };

    dispatch(
      agencyMessageAddUpdate({
        id: AgencyId,
        formData: payload,
        buttonKey: `updateMessageDetails-${AgencyId}`,
      })
    )
      .unwrap()
      .then(() => {
        getAgencyId();
        HHAOffices();
        setDeleteMessages([]);
        setDeleteOffices([]);
        setDeleteModules([]);
        setInitialMessageDetails(updateMessageDetails);
      });
  };

  const handleOtherProviderTestAPIData = (data) => {
    setSendTestAPIData(data);
  }; 
  const OtherTestAPICheck =
    updateMessageDetails?.isOtherProvider &&
    updateMessageDetails?.OtherProvider?.some(
      (provider) => provider.Tested == false
    ); 
  return (
    <>
      {loading["agencyMessageDetails"] ? (
        <Loader />
      ) : (
        <div
          className={`tab-pane fade show ${
            activeTab == "message-tab" ? "active" : ""
          } `}
          id="message-tab-pane"
          role="tabpanel"
          aria-labelledby="message-tab"
          tabIndex={0}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <h3 className="mt-3 ft-w600 heading-api-title text-dark ft-18">
              Messaging Details
            </h3>
            <div className="row mt-4 mb-2 items-center">
              <div className="col-auto">
                <h3 className="mb-0 ft-w600 text-dark ft-18">ITP Provider</h3>
              </div>
              <div className="col-auto">
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    autoComplete="off"
                    type="checkbox"
                    className="sr-only peer"
                    checked={updateMessageDetails?.isITPProvider}
                    onChange={handleToggle}
                  />
                  <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
                  <span className="ms-2 text-sm font-medium text-dark">
                    {updateMessageDetails?.isITPProvider ? "Yes" : " No"}
                  </span>
                </label>
              </div>
            </div>
            {updateMessageDetails?.isITPProvider && (
              <>
                <div className="row g-3 align-items-center mb-3 agency-detail-row">
                  <div className="col-xxl-3 col-md-6">
                    <label htmlFor="carrier" className="form-label mb-0 ft-14">
                      Carrier
                    </label>
                    <select
                      className="form-select form-select-sm"
                      aria-label="Carrier select"
                      id="carrier"
                      value={
                        updateMessageDetails?.ITPProvider?.[0]
                          ?.PhoneCarrierId || ""
                      }
                      onChange={(e) =>
                        handleITPProviderChange(
                          updateMessageDetails?.ITPProvider?.[0]?.id,
                          "PhoneCarrierId",
                          e.target.value
                        )
                      }
                    >
                      <option value="">Select Carrier</option>
                      {listingData?.data?.map((item) => (
                        <option key={item.Id} value={item.Id}>
                          {item.CarrierName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-3">
                    <label className="form-label mb-0 ft-14">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      autoComplete="off"
                      type="text"
                      id="inputPassword6"
                      className="form-control form-control-sm"
                      aria-describedby="passwordHelpInline"
                      value={
                        formatPhoneNumber(
                          updateMessageDetails?.ITPProvider?.[0]
                            ?.SenderPhoneNumber
                        ) || ""
                      }
                      onChange={(e) =>
                        handleITPProviderChange(
                          updateMessageDetails?.ITPProvider?.[0]?.id,
                          "SenderPhoneNumber",
                          formatPhoneNumber(e.target.value)
                        )
                      }
                      placeholder="Phone Number"
                      maxLength={14}
                    />
                  </div>
                </div>
                <div className="accordion-body px-0 mb-0" id="ourProvider">
                  <div className=" ">
                    <table className="table table-replicationd-etails mb-2">
                      <thead>
                        <tr>
                          <th width="25%" className="py-1 align-middle">
                            <label
                              htmlFor="basiInput"
                              className="form-label mb-0"
                            >
                              Office <span className="text-red-500">*</span>
                            </label>
                          </th>
                          <th width="25%" className="py-1 align-middle">
                            <label
                              htmlFor="basiInput"
                              className="form-label mb-0"
                            >
                              Module <span className="text-red-500">*</span>
                            </label>
                          </th>
                          <th className="py-1 align-middle">
                            <label
                              htmlFor="basiInput"
                              className="form-label mb-0"
                            >
                              Phone Number{" "}
                              <span className="text-red-500">*</span>
                            </label>
                          </th>
                          <th
                            className="py-1 text-center"
                            width="150px"
                            min-width="150px"
                          >
                            <button
                              aria-pressed="false"
                              data-target="messageProvideTable"
                              className="showTableBody btn p-0 leading-[0]"
                              type="button"
                              onClick={() =>
                                setShowDropdown(showDropdown ? false : true)
                              }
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
                        id="messageProvideTable"
                      >
                        <tr>
                          <td className="text-end p-2" colSpan={6}>
                            <button
                              type="button"
                              className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                              onClick={addITPProvider}
                            >
                              <i className="ri-add-line" /> Add
                            </button>
                          </td>
                        </tr>
                        {updateMessageDetails?.ITPProvider?.filter(
                          (provider) =>
                            provider &&
                            !DeleteMessages.some(
                              (deleted) => deleted.Id === provider.Id
                            )
                        )?.map(
                          (item, index) =>
                            index !== 0 && (
                              <tr key={index}>
                                <td className="relative">
                                  <div className="select2-new">
                                    <CustomMultiOfficeSelect
                                      options={getAvailableOffices()?.map(
                                        (office) => ({
                                          value: office.Id,
                                          label: office.OfficeName,
                                        })
                                      )}
                                      selectedValues={
                                        item.OfficeId
                                          ? item.OfficeId.map(
                                              (office) => office.Id
                                            )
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
                                            item.OfficeId?.map((o) => o.Id) ||
                                              [],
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
                                    selectedValues={item.ModuleId?.map(
                                      (mod) => mod.Id
                                    )}
                                    onChange={(selected) =>
                                      handleModuleSelection(
                                        item.id,
                                        selected,
                                        []
                                      )
                                    }
                                    onDelete={(deleted) => {
                                      item.Id &&
                                        handleModuleSelection(
                                          item.id,
                                          item.ModuleId?.map((m) => m.Id) || [],
                                          deleted,
                                          item?.Id
                                        );
                                    }}
                                    placeholder="Select Modules"
                                  />
                                </td>
                                <td className="align-middle">
                                  <input
                                    autoComplete="off"
                                    type="text"
                                    value={
                                      formatPhoneNumber(
                                        item.SenderPhoneNumber
                                      ) || ""
                                    }
                                    onChange={(e) =>
                                      handleITPProviderChange(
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
                                <td className="text-end align-middle">
                                  <div className="flex justify-end items-center">
                                    <button
                                      type="button"
                                      className="btn btn-danger text-nowrap ft-12 btn-round btn-sm-new green-btn inline-flex items-center gap-2"
                                      onClick={() =>
                                        removeITPProvider(item.id, item?.Id)
                                      }
                                    >
                                      <RiDeleteBin5Line className="inline" />{" "}
                                      <span>Remove</span>
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            )
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
            {apiErrors.ITPProvider && (
              <p className="">
                <div className="invalid-feedback block">
                  {apiErrors.ITPProvider}
                </div>
              </p>
            )}
            <hr className="my-4" />
            <AgencyProvider
              register={register}
              updateMessageDetails={updateMessageDetails}
              setUpdateMessageDetails={setUpdateMessageDetails}
              modulesList={modulesList}
              apiErrors={apiErrors}
              handleOtherProviderTestAPIData={handleOtherProviderTestAPIData}
              getAvailableOffices={getAvailableOffices}
              setDeleteMessages={setDeleteMessages}
              DeleteMessages={DeleteMessages}
              initialMessageDetails={initialMessageDetails}
              setDeleteOffices={setDeleteOffices}
              DeleteOffices={deleteOffices}
              setDeleteModules={setDeleteModules}
              DeleteModules={deleteModules}
              watch={watch}
            />
            <div className="col-12 mb-3 text-end">
              <ReusableButton
                type="submit"
                label="Save Messaging Details"
                isLoading={btnLoader}
                isDisabled={btnLoader || !hasChanges || OtherTestAPICheck}
                className="btn btn-success btn-success-new ft-12 btn-sm-new green-btn"
              />
            </div>
          </form>
        </div>
      )}
      <AgencyProviderTestAPI
        AgencyId={AgencyId}
        sendTestAPIData={sendTestAPIData}
        updateMessageDetails={updateMessageDetails}
        setUpdateMessageDetails={setUpdateMessageDetails}
      />
    </>
  );
}
