import { useEffect, useState, useMemo } from "react";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import AgencyEmail from "./AgencyEmail";
import CustomMultiSelect from "../../CustomMultiSelect/CustomMultiSelect";
import Loader from "../../../../../../Utility/Loader/Loader";
import {
  agencySMTP,
  agencySMTPAddUpdate,
} from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/SMTPDetailsThunks";
import SMTPTestAPI from "./Modal/SMTPTestAPI";
import { EncryptData } from "../../../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../../../Utility/EncryptDecryptData/SafeDecrypt";
import CustomMultiOfficeSelect from "../../CustomMultiSelect/CustomMultiOfficeSelect";
import { generateId } from "../../../../../../Utility/GenerateId/GenerateId";
import ReusableButton from "../../../../../../Utility/GloballyButton/ReusableButton";

export default function SMTPDetails({ modulesList, activeTab }) {
  const { register, handleSubmit } = useForm();
  const [showDropdown, setShowDropdown] = useState(true);
  const AgencyId = useParams()?.id;
  const dispatch = useDispatch();
  const { smtp, loading } = useSelector((state) => state.AgencyTab);
  const apiErrors = useSelector(
    (state) => state.apiStatus.error?.[`updateSMTP-${AgencyId}`] || {}
  );
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.[`updateSMTP-${AgencyId}`]
  );
  const officeList = useSelector((state) => state.AgencyTab.offices);
  const [updateSMTPDetails, setUpdateSMTPDetails] = useState({});
  const [DeleteSmtp, setDeleteSmtp] = useState([]);
  const [deleteOffices, setDeleteOffices] = useState([]);
  const [deleteModules, setDeleteModules] = useState([]);
  const [sendTestAPIData, setSendTestAPIData] = useState({});
  const [testApiErr, setTestApiErr] = useState({});
  const [initialSMTPDetails, setInitialSMTPDetails] = useState(null);
  const [updatedRows, setUpdatedRows] = useState({
    ITPSmtp: new Set(),
    OtherProvider: new Set(),
  });
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Helper function to compare ITPSmtp with initial state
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

  const getAgencyId = async () => {
    dispatch(agencySMTP(AgencyId)).unwrap();
  };

  useEffect(() => {
    getAgencyId();
  }, [AgencyId]);

  useEffect(() => { 
    if (smtp) {
      const newDetails = {
        ...smtp,
        ITPSmtp:
          smtp?.ITPSmtp?.length > 0
            ? smtp?.ITPSmtp.map((provider) => ({
                ...provider,
                id: provider.id || generateId(),
                Tested: provider?.Id ? true : false,
                SmtpApiType: provider?.SmtpApiType || "SMTP",
              }))
            : [
                {
                  id: generateId(),
                  Id: null,
                  ModuleId: [],
                  OfficeId: [],
                  Host: "",
                  Port: "",
                  Tested: false,
                  Encryption: "3",
                  Username: "",
                  Password: "",
                  FromEmail: "",
                  FromName: "",
                  SmtpApiType: "SMTP",
                  ClientId: "",
                  ClientSecret: "",
                  TenantId: "",
                },
              ],
        OtherProvider:
          smtp?.OtherProvider?.length > 0
            ? smtp?.OtherProvider.map((provider) => ({
                ...provider,
                id: provider.id || generateId(),
                Tested: provider?.Id ? true : false,
                SmtpApiType: provider?.SmtpApiType || "SMTP",
              }))
            : [
                {
                  id: generateId(),
                  Id: null,
                  ModuleId: [],
                  OfficeId: [],
                  Host: "",
                  Port: "",
                  Tested: false,
                  Encryption: "3",
                  Username: "",
                  Password: "",
                  FromEmail: "",
                  FromName: "",
                  SmtpApiType: "SMTP",
                  ClientId: "",
                  ClientSecret: "",
                  TenantId: "",
                },
              ],
      }; 
      setUpdateSMTPDetails(newDetails);
      setInitialSMTPDetails(newDetails);
      setUpdatedRows({ ITPSmtp: new Set(), OtherProvider: new Set() });
    }
  }, [smtp]);

  const isEmptyITPSMTP = (smtp) => {
    return (
      (smtp.ModuleId?.length || 0) === 0 &&
      (smtp.OfficeId?.length || 0) === 0 &&
      (smtp.Host || "") === "" &&
      (smtp.Port || "") === "" &&
      (smtp.Encryption || "3") === "3" &&
      (smtp.Username || "") === "" &&
      (smtp.Password || "") === "" &&
      (smtp.FromEmail || "") === "" &&
      (smtp.FromName || "") === "" &&
      (smtp.ClientId || "") === "" &&
      (smtp.ClientSecret || "") === "" &&
      (smtp.TenantId || "") === ""
    );
  };

  const isEmptyOtherProvider = (provider) => {
    return (
      (provider.ModuleId?.length || 0) === 0 &&
      (provider.OfficeId?.length || 0) === 0 &&
      (provider.Host || "") === "" &&
      (provider.Port || "") === "" &&
      (provider.Encryption || "3") === "3" &&
      (provider.Username || "") === "" &&
      (provider.Password || "") === "" &&
      (provider.FromEmail || "") === "" &&
      (provider.FromName || "") === "" &&
      (provider.ClientId || "") === "" &&
      (provider.ClientSecret || "") === "" &&
      (provider.TenantId || "") === ""
    );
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

  const isTestApiDisabled = (smtp) => {
    const requiredFields = hasRequiredFieldsForTestAPI(smtp);
    const providerChanges = !areObjectsEqual(
      smtp,
      initialSMTPDetails?.ITPSmtp?.find((s) => s.id === smtp.id)
    );
    const isTested = smtp?.Tested;
    return !requiredFields || !providerChanges || isTested;
  };

  const hasChanges = useMemo(() => {
    if (!initialSMTPDetails) return false;

    const hasITPChanges = updateSMTPDetails?.ITPSmtp?.some((smtp) => {
      const initialSmtp = initialSMTPDetails?.ITPSmtp?.find(
        (p) => p.id === smtp.id
      );
      const isModified =
        !areObjectsEqual(smtp, initialSmtp) || updatedRows.ITPSmtp.has(smtp.id);
      return (
        (!initialSmtp && !isEmptyITPSMTP(smtp)) || (initialSmtp && isModified)
      );
    });

    const hasOtherChanges = updateSMTPDetails?.OtherProvider?.some(
      (provider) => {
        const initialProvider = initialSMTPDetails?.OtherProvider?.find(
          (p) => p.id === provider.id
        );
        const isModified =
          !areObjectsEqual(provider, initialProvider) ||
          updatedRows.OtherProvider.has(provider.id);

        return (
          (!initialProvider && !isEmptyOtherProvider(provider)) ||
          (initialProvider && isModified)
        );
      }
    );

    const hasMicrosoftChanges =
      updateSMTPDetails?.SmtpApiType !== initialSMTPDetails?.SmtpApiType ||
      updateSMTPDetails?.ClientId !== initialSMTPDetails?.ClientId ||
      updateSMTPDetails?.ClientSecret !== initialSMTPDetails?.ClientSecret ||
      updateSMTPDetails?.TenantId !== initialSMTPDetails?.TenantId;
    return (
      hasITPChanges ||
      hasOtherChanges ||
      hasMicrosoftChanges ||
      DeleteSmtp.length > 0 ||
      deleteOffices.length > 0 ||
      deleteModules.length > 0 ||
      updateSMTPDetails?.IsITPSmtp !== initialSMTPDetails?.IsITPSmtp ||
      updateSMTPDetails?.IsOtherSmtp !== initialSMTPDetails?.IsOtherSmtp
    );
  }, [
    updateSMTPDetails,
    DeleteSmtp,
    deleteOffices,
    deleteModules,
    updatedRows,
    initialSMTPDetails,
  ]);

  const handleToggle = () => {
    const newValue = !updateSMTPDetails.IsITPSmtp;

    let additionalDeletes = [];

    if (!newValue && updateSMTPDetails.ITPSmtp.length > 0) {
      additionalDeletes = updateSMTPDetails.ITPSmtp.filter(
        (p) => p.Id !== null
      ).map((p) => ({ Id: p.Id }));
    }

    setDeleteSmtp((prev) => [...prev, ...additionalDeletes]);

    setUpdateSMTPDetails((prev) => ({
      ...prev,
      IsITPSmtp: newValue,
      IsOtherSmtp: newValue ? false : prev.IsOtherSmtp,
    }));
  };

  const addITPSmtp = () => {
    const newId = generateId();

    setUpdateSMTPDetails((prev) => ({
      ...prev,
      ITPSmtp: [
        ...(prev.ITPSmtp || []),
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
      ITPSmtp: new Set([...prev.ITPSmtp, newId]),
    }));
  };

  const removeITPSmtp = (id, dataId) => {
    setUpdateSMTPDetails((prev) => ({
      ...prev,
      ITPSmtp: prev.ITPSmtp.filter((smtp) => smtp.id !== id),
    }));
    if (dataId) {
      setDeleteSmtp((prev) => [...prev, { Id: dataId }]);
    }
    setUpdatedRows((prev) => {
      const newITPSmtp = new Set(prev.ITPSmtp);
      newITPSmtp.delete(id);
      return { ...prev, ITPSmtp: newITPSmtp };
    });
  };

  const handleITPSmtpChange = (id, field, value) => {
    setUpdateSMTPDetails((prev) => {
      const updatedSMTP = prev.ITPSmtp.map((smtp) => {
        if (smtp.id === id) {
          const normalizedValue =
            field === "Port" ? value.replace(/[^0-9]/g, "") : value;
          const updatedSmtp = { ...smtp, [field]: normalizedValue };

          const initialSmtp = initialSMTPDetails?.ITPSmtp?.find(
            (s) => s.id === id
          );
          if (smtp.Tested && smtp.Id && initialSmtp) {
            const isSameAsInitial = areObjectsEqual(updatedSmtp, initialSmtp); 
            if (!isSameAsInitial) {
              updatedSmtp.Tested = false; 
            }
          }

          return updatedSmtp;
        }
        return smtp;
      });

      const currentSMTP = updatedSMTP.find((s) => s.id === id);
      const initialSMTP = initialSMTPDetails?.ITPSmtp?.find((s) => s.id === id);

      if (initialSMTP && areObjectsEqual(currentSMTP, initialSMTP)) { 
        setUpdatedRows((prev) => {
          const newITPSmtp = new Set(prev.ITPSmtp);
          newITPSmtp.delete(id);
          return { ...prev, ITPSmtp: newITPSmtp };
        });
      } else { 
        setUpdatedRows((prev) => ({
          ...prev,
          ITPSmtp: new Set([...prev.ITPSmtp, id]),
        }));
      }

      return { ...prev, ITPSmtp: updatedSMTP };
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

    setUpdateSMTPDetails((prev) => {
      const updatedSMTP = prev.ITPSmtp.map((smtp) => {
        if (smtp.id === id) {
          const updatedSmtp = {
            ...smtp,
            ModuleId: selectedModules.map((moduleId) => ({ Id: moduleId })),
          };

          const initialSmtp = initialSMTPDetails?.ITPSmtp?.find(
            (s) => s.id === id
          );
          if (smtp.Tested && smtp.Id && initialSmtp) {
            const isSameAsInitial = areObjectsEqual(updatedSmtp, initialSmtp); 
            if (!isSameAsInitial) {
              updatedSmtp.Tested = false; 
            }
          }

          return updatedSmtp;
        }
        return smtp;
      });

      const currentSMTP = updatedSMTP.find((s) => s.id === id);
      const initialSMTP = initialSMTPDetails?.ITPSmtp?.find((s) => s.id === id);

      if (initialSMTP && areObjectsEqual(currentSMTP, initialSMTP)) { 
        setUpdatedRows((prev) => {
          const newITPSmtp = new Set(prev.ITPSmtp);
          newITPSmtp.delete(id);
          return { ...prev, ITPSmtp: newITPSmtp };
        });
      } else { 
        setUpdatedRows((prev) => ({
          ...prev,
          ITPSmtp: new Set([...prev.ITPSmtp, id]),
        }));
      }

      return { ...prev, ITPSmtp: updatedSMTP };
    });
  };

  const handleOfficesSelection = (
    id,
    selectedOffices,
    deletedOffices,
    parentId
  ) => {
    const currentProvider = updateSMTPDetails.ITPSmtp.find((p) => p.id === id);
    const selectedModules = currentProvider?.ModuleId || [];
    const filteredModules = selectedModules.filter((mod) => {
      return !updateSMTPDetails.ITPSmtp.some(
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

    setUpdateSMTPDetails((prev) => {
      const updatedSMTP = prev.ITPSmtp.map((provider) => {
        if (provider.id === id) {
          const updatedSmtp = {
            ...provider,
            OfficeId: selectedOffices.map((officeId) => ({ Id: officeId })),
            ModuleId: filteredModules,
          };

          const initialSmtp = initialSMTPDetails?.ITPSmtp?.find(
            (s) => s.id === id
          );
          if (provider.Tested && provider.Id && initialSmtp) {
            const isSameAsInitial = areObjectsEqual(updatedSmtp, initialSmtp); 
            if (!isSameAsInitial) {
              updatedSmtp.Tested = false; 
            }
          }

          return updatedSmtp;
        }
        return provider;
      });

      const currentSMTP = updatedSMTP.find((s) => s.id === id);
      const initialSMTP = initialSMTPDetails?.ITPSmtp?.find((s) => s.id === id);

      if (initialSMTP && areObjectsEqual(currentSMTP, initialSMTP)) { 
        setUpdatedRows((prev) => {
          const newITPSmtp = new Set(prev.ITPSmtp);
          newITPSmtp.delete(id);
          return { ...prev, ITPSmtp: newITPSmtp };
        });
      } else { 
        setUpdatedRows((prev) => ({
          ...prev,
          ITPSmtp: new Set([...prev.ITPSmtp, id]),
        }));
      }

      return { ...prev, ITPSmtp: updatedSMTP };
    });
  };

  const getAvailableModules = (currentRowId, currentOfficeIds) => {
    const selectedOfficeModulePairs = updateSMTPDetails.ITPSmtp?.filter(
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

  const getAvailableOffices = () => {
    return officeList || [];
  };

  const onSubmit = () => {
    const getAllKeys = (arr) =>
      arr?.reduce(
        (keys, obj) => new Set([...keys, ...Object.keys(obj)]),
        new Set()
      );

    const normalizeObjects = (firstData, arr, allKeys, removeId = false) => {
      if (!arr || arr.length === 0) return [];

      const firstObj = firstData[0];

      return arr.map((obj) => {
        const smtpType = obj.SmtpApiType || firstObj.SmtpApiType || "SMTP";

        return [...allKeys].reduce((acc, key) => {
          if (removeId && key === "id") return acc;

          let value;

          if (key === "Id") {
            value = obj[key];
          } else {
            value = obj[key] ?? firstObj[key] ?? "";
          }

          // ✅ Blank out fields not matching SmtpApiType
          if (smtpType === "API") {
            if (
              ["Host", "Port", "Username", "Password", "Encryption"].includes(
                key
              )
            ) {
              value = "";
            }
          } else if (smtpType === "SMTP") {
            if (["ClientId", "ClientSecret", "TenantId"].includes(key)) {
              value = "";
            }
          }

          // ✅ Encrypt sensitive fields
          if (["Password", "ClientSecret", "TenantId"].includes(key) && value) {
            const lastEqualIndex = value.lastIndexOf("=");
            const encryptedPart =
              lastEqualIndex !== -1
                ? value.slice(0, lastEqualIndex + 1)
                : value;
            const appendedPart =
              lastEqualIndex !== -1 ? value.slice(lastEqualIndex + 1) : "";
            const finalValue = SafeDecrypt(encryptedPart) + appendedPart;
            value = finalValue && EncryptData(finalValue.trim());
          }

          acc[key] = value;
          return acc;
        }, {});
      });
    };

    const allITPSmtpKeys = getAllKeys(updateSMTPDetails?.ITPSmtp || []);
    const allOtherProviderKeys = getAllKeys(
      updateSMTPDetails?.OtherProvider || []
    );

    const updatedITPSmtp = updateSMTPDetails?.ITPSmtp?.filter(
      (smtp) => updatedRows.ITPSmtp.has(smtp.id) || smtp.Id === null
    );
    const updatedOtherProvider = updateSMTPDetails?.OtherProvider?.filter(
      (provider) =>
        updatedRows.OtherProvider.has(provider.id) || provider.Id === null
    );

    // Normalize top-level Microsoft fields
    // const microsoftFields = {
    //   SmtpApiType: updateSMTPDetails?.SmtpApiType || "SMTP",
    //   ClientId: updateSMTPDetails?.ClientId
    //     ? EncryptData(updateSMTPDetails.ClientId.trim())
    //     : "",
    //   ClientSecret: updateSMTPDetails?.ClientSecret
    //     ? EncryptData(updateSMTPDetails.ClientSecret.trim())
    //     : "",
    //   TenantId: updateSMTPDetails?.TenantId
    //     ? EncryptData(updateSMTPDetails.TenantId.trim())
    //     : "",
    // };

    const payload = {
      IsITPSmtp: updateSMTPDetails?.IsITPSmtp,
      ITPSmtp: normalizeObjects(
        updateSMTPDetails?.ITPSmtp,
        updatedITPSmtp,
        allITPSmtpKeys,
        true
      ),
      IsOtherSmtp: updateSMTPDetails?.IsOtherSmtp,
      OtherProvider: normalizeObjects(
        updateSMTPDetails?.OtherProvider,
        updatedOtherProvider,
        allOtherProviderKeys,
        true
      ),
      // ...microsoftFields,
      DeleteSMTPRow: DeleteSmtp,
      DeleteOffices: deleteOffices,
      DeleteModules: deleteModules,
    };
 

    dispatch(
      agencySMTPAddUpdate({
        id: AgencyId,
        formData: payload,
        buttonKey: `updateSMTP-${AgencyId}`,
      })
    )
      .unwrap()
      .then(() => {
        getAgencyId();
        setDeleteSmtp([]);
        setDeleteOffices([]);
        setDeleteModules([]);
        setUpdatedRows({ ITPSmtp: new Set(), OtherProvider: new Set() });
      });
  };

  const handleOtherProviderTestAPIData = (data) => {
    setSendTestAPIData(data);
  };

  const openModalBtn = (mailType, data) => { 
    const processValue = (val) => {
      if (!val) return "";
      const lastEqualIndex = val.lastIndexOf("=");
      const encryptedPart =
        lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
      const appendedPart =
        lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
      return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
    };

    let updateData = { ...data };

    if (updateData?.Password) {
      updateData.Password = processValue(updateData.Password);
    }
    if (updateData?.ClientSecret) {
      updateData.ClientSecret = processValue(updateData.ClientSecret);
    }
    if (updateData?.TenantId) {
      updateData.TenantId = processValue(updateData.TenantId);
    }

    if (!hasRequiredFieldsForTestAPI(updateData)) {
      setTestApiErr((prev) => ({
        ...prev,
        [updateData.id]: "All required fields must be filled",
      }));
      return;
    }
 
    handleOtherProviderTestAPIData(updateData);
    setTestApiErr((prev) => ({ ...prev, [updateData.id]: "" }));
  };

  const ITPTestAPICheck =
    updateSMTPDetails?.IsITPSmtp &&
    updateSMTPDetails?.ITPSmtp?.some((provider) => provider.Tested === false);
  const OtherTestAPICheck =
    updateSMTPDetails?.IsOtherSmtp &&
    updateSMTPDetails?.OtherProvider?.some(
      (provider) => provider.Tested === false
    ); 
  return (
    <>
      {loading["agencySMTP"] ? (
        <Loader />
      ) : (
        <div
          className={`tab-pane fade show ${
            activeTab === "smtp-tab" ? "active" : ""
          }`}
          id="smtp-tab-pane"
          role="tabpanel"
          aria-labelledby="smtp-tab"
          tabIndex={0}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <h3 className="mt-3 ft-w600 heading-api-title text-dark ft-18">
              SMTP Details
            </h3>
            <div className="row mt-4 align-items-center">
              <div className="col-auto">
                <h3 className="mb-0 ft-w600 text-dark ft-18">ITP Email</h3>
              </div>
              <div className="col-auto">
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    autoComplete="off"
                    type="checkbox"
                    className="sr-only peer"
                    checked={updateSMTPDetails?.IsITPSmtp}
                    onChange={handleToggle}
                  />
                  <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
                  <span className="ms-2 text-sm font-medium text-dark">
                    {updateSMTPDetails?.IsITPSmtp ? "Yes" : "No"}
                  </span>
                </label>
              </div>
              {updateSMTPDetails?.IsITPSmtp && (
                <div className=" col text-end ">
                  <button
                    type="button"
                    className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                    onClick={addITPSmtp}
                  >
                    <i className="ri-add-line" /> Add
                  </button>
                </div>
              )}
            </div>
            {updateSMTPDetails?.IsITPSmtp && (
              <div className="mt-3 mb-0 table-responsive">
                {updateSMTPDetails?.ITPSmtp?.map((item) => (
                  <table
                    key={item.id}
                    className="table table-replicationd-etails"
                  >
                    <thead>
                      <tr>
                        <th width="20%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            SMTP API Type{" "}
                            <span className="text-red-500">*</span>
                          </label>
                        </th>
                        <th width="20%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Office <span className="text-red-500">*</span>
                          </label>
                        </th>
                        <th width="20%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Module <span className="text-red-500">*</span>
                          </label>
                        </th>
                        {item.SmtpApiType === "API" ? (
                          <>
                            <th width="20%" className="py-1 align-middle">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Client ID{" "}
                                <span className="text-red-500">*</span>
                              </label>
                            </th>
                            <th width="20%" className="py-1 align-middle">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Client Secret{" "}
                                <span className="text-red-500">*</span>
                              </label>
                            </th>
                            <th width="20%" className="py-1 align-middle">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Tenant ID{" "}
                                <span className="text-red-500">*</span>
                              </label>
                            </th>
                          </>
                        ) : (
                          <>
                            <th width="20%" className="py-1 align-middle">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Host <span className="text-red-500">*</span>
                              </label>
                            </th>
                            <th width="20%" className="py-1 align-middle">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Port <span className="text-red-500">*</span>
                              </label>
                            </th>
                            <th width="20%" className="py-1 align-middle">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Username <span className="text-red-500">*</span>
                              </label>
                            </th>
                            <th width="20%" className="py-1 align-middle">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Password <span className="text-red-500">*</span>
                              </label>
                            </th>
                            <th width="20%" className="py-1 align-middle">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Encryption{" "}
                                <span className="text-red-500">*</span>
                              </label>
                            </th>
                          </>
                        )}

                        <th width="20%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            From Name <span className="text-red-500">*</span>
                          </label>
                        </th>
                        <th width="20%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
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
                              className="form-select form-select-sm"
                              value={item.SmtpApiType || "SMTP"}
                              onChange={(e) =>
                                handleITPSmtpChange(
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
                        </td>
                        <td className="p-2">
                          <div className="select2-new">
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
                                className="min-w-[150px] form-control form-control-sm w-100"
                                value={item.ClientId || ""}
                                onChange={(e) =>
                                  handleITPSmtpChange(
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
                                className="min-w-[150px] form-control form-control-sm w-100"
                                placeholder="Client Secret"
                                value={item.ClientSecret || ""}
                                onChange={(e) =>
                                  handleITPSmtpChange(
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
                                className="min-w-[150px] form-control form-control-sm w-100"
                                value={item.TenantId || ""}
                                onChange={(e) =>
                                  handleITPSmtpChange(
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
                                  handleITPSmtpChange(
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
                                  handleITPSmtpChange(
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
                                  handleITPSmtpChange(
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
                                  handleITPSmtpChange(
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
                                  handleITPSmtpChange(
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
                            {...register(`ITPSmtp.${item.id}.FromName`)}
                            type="text"
                            value={item.FromName ?? ""}
                            onChange={(e) =>
                              handleITPSmtpChange(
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
                            {...register(`ITPSmtp.${item.id}.FromEmail`)}
                            type="text"
                            value={item.FromEmail ?? ""}
                            onChange={(e) =>
                              handleITPSmtpChange(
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
                              onClick={() => openModalBtn("ITP", item)}
                              data-bs-toggle="modal"
                              data-bs-target="#test-smtp-api-modal"
                              disabled={isTestApiDisabled(item)}
                              data-tooltip="Test API"
                            >
                              <i className="ri-phone-find-line label-icon align-middle "></i>{" "}
                            </button>
                            <button
                              type="button"
                              data-tooltip="Delete"
                              className="btn btn-sm btn-danger green-btn"
                              onClick={() => removeITPSmtp(item.id, item?.Id)}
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
            {apiErrors.ITPSmtp && (
              <p className="">
                <div className="invalid-feedback block">
                  {apiErrors.ITPSmtp}
                </div>
              </p>
            )}
            <hr className="my-3" />
            <AgencyEmail
              register={register}
              updateSMTPDetails={updateSMTPDetails}
              setUpdateSMTPDetails={setUpdateSMTPDetails}
              modulesList={modulesList}
              apiErrors={apiErrors}
              openModalBtn={openModalBtn}
              testApiErr={testApiErr}
              getAvailableOffices={getAvailableOffices}
              setDeleteSmtp={setDeleteSmtp}
              DeleteSmtp={DeleteSmtp}
              setDeleteOffices={setDeleteOffices}
              DeleteOffices={deleteOffices}
              setDeleteModules={setDeleteModules}
              DeleteModules={deleteModules}
              updatedRows={updatedRows}
              setUpdatedRows={setUpdatedRows}
              initialSMTPDetails={initialSMTPDetails}
            />
            <div className="col-12 mb-3 text-end">
              <ReusableButton
                type="submit"
                label="Save SMTP Details"
                isLoading={btnLoader}
                className="btn btn-success btn-success-new ft-12 btn-sm-new green-btn"
                isDisabled={
                  btnLoader ||
                  !hasChanges ||
                  ITPTestAPICheck ||
                  OtherTestAPICheck
                }
              />
            </div>
          </form>
        </div>
      )}
      <SMTPTestAPI
        AgencyId={AgencyId}
        sendTestAPIData={sendTestAPIData}
        setTestApiErr={setTestApiErr}
        setUpdateSMTPDetails={setUpdateSMTPDetails}
      />
    </>
  );
}
