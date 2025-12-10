import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import HomeCareReplication from "./HomeCareReplication";
import Loader from "../../../../../../Utility/Loader/Loader";
import debounce from "lodash.debounce";
import {
  agencyHHA,
  agencyHHAAddUpdate,
  TestHHAAExchange,
} from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/HomeCareThunks";
import { EncryptData } from "../../../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../../../Utility/EncryptDecryptData/SafeDecrypt";
import CustomMultiOfficeSelect from "../../CustomMultiSelect/CustomMultiOfficeSelect";
import { generateId } from "../../../../../../Utility/GenerateId/GenerateId";
import ReusableButton from "../../../../../../Utility/GloballyButton/ReusableButton";

export default function HomeCareManagement({
  modulesList,
  agencyData,
  activeTab,
}) {
  const { register, handleSubmit } = useForm();
  const [showDropdown, setShowDropdown] = useState(true);
  const AgencyId = useParams()?.id;
  const dispatch = useDispatch();
  const { loading, hha } = useSelector((state) => state.AgencyTab);
  const apiErrors = useSelector(
    (state) => state.apiStatus.error?.[`updateHHAApis-${AgencyId}`] || {}
  );
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.[`updateHHAApis-${AgencyId}`]
  );
  const testbtnLoader = useSelector(
    (state) => state.apiStatus.loading?.[`testHHAApis-${AgencyId}`]
  );
  const officeList = useSelector((state) => state.AgencyTab.offices);

  const [updateHHAApis, setUpdateHHAApis] = useState({});
  const [DeleteHHAAPIRow, setDeleteHHAAPIRow] = useState([]);
  const [DeleteOfficesAPI, setDeleteOfficesAPI] = useState([]);
  const [DeleteHHAReplicationRow, setDeleteHHAReplicationRow] = useState([]);
  const [DeleteOffices, setDeleteOffices] = useState([]);
  const [DeleteModules, setDeleteModules] = useState([]);
  const [updatedRows, setUpdatedRows] = useState({
    HHAExchangeAPIs: new Set(),
    HHAReplication: new Set(),
  });
  const [initialHHAApis, setInitialHHAApis] = useState(null);
  const [testApiErr, setTestApiErr] = useState({});

  const getHHAApis = async () => {
    dispatch(agencyHHA(AgencyId)).unwrap();
  };

  const getHHAApisDebounced = debounce(() => {
    getHHAApis();
  }, 500);

  useEffect(() => {
    getHHAApisDebounced();
  }, [AgencyId]);

  useEffect(() => {
    const addIdToObjects = (array) =>
      (array || []).map((obj) => ({
        ...obj,
        id: obj.id || generateId(),
        Tested: obj.Id ? true : false, // Assume existing APIs are tested
      }));

    const updatedData = {
      ...hha,
      HHAExchangeAPIs: addIdToObjects(hha?.HHAExchangeAPIs) || [
        {
          id: generateId(),
          Id: null,
          OfficeId: [],
          WebServiceURL: "",
          AppName: "",
          AppKey: "",
          AppSecret: "",
          Tested: false,
        },
      ],
      HHAReplication: addIdToObjects(hha?.HHAReplication) || [],
    };
 
    setUpdateHHAApis(updatedData);
    setInitialHHAApis(updatedData);
    setUpdatedRows({ HHAExchangeAPIs: new Set(), HHAReplication: new Set() });
  }, [hha]);

  // Helper function to compare HHAExchangeAPIs with initial state
  const areObjectsEqual = (current, initial) => {
    if (!initial) return false;

    const fields = ["WebServiceURL", "AppName", "AppKey", "AppSecret"];

    for (const field of fields) {
      const currentValue = current[field] ? String(current[field]).trim() : "";
      const initialValue = initial[field] ? String(initial[field]).trim() : "";
      if (currentValue !== initialValue) { 
        return false;
      }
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

  const hasRequiredFieldsForTestAPI = (api) => {
    if (!api) return false;

    const hasWebServiceURL = !!(api.WebServiceURL && api.WebServiceURL.trim());
    const hasAppName = !!(api.AppName && api.AppName.trim());
    const hasAppKey = !!(api.AppKey && api.AppKey.trim());
    const hasAppSecret = !!(api.AppSecret && api.AppSecret.trim());

    return hasWebServiceURL && hasAppName && hasAppKey && hasAppSecret;
  };

  const isTestApiDisabled = (api) => {
    const requiredFields = hasRequiredFieldsForTestAPI(api);
    const initialAPI = initialHHAApis?.HHAExchangeAPIs?.find(
      (a) => a.id === api.id
    );
    const apiChanges = !areObjectsEqual(api, initialAPI);
    const isTested = api?.Tested;

    return !requiredFields || (!apiChanges && initialAPI) || isTested;
  };

  const addHHAApis = () => {
    const newId = generateId();
    setUpdateHHAApis((prev) => ({
      ...prev,
      HHAExchangeAPIs: [
        ...(Array.isArray(prev.HHAExchangeAPIs) ? prev.HHAExchangeAPIs : []),
        {
          id: newId,
          Id: null,
          OfficeId: [],
          WebServiceURL: "",
          AppName: "",
          AppKey: "",
          AppSecret: "",
          Tested: false,
        },
      ],
    }));
    setUpdatedRows((prev) => ({
      ...prev,
      HHAExchangeAPIs: new Set([...prev.HHAExchangeAPIs, newId]),
    })); 
  };

  const removeHHAAPIs = (id, dataId) => {
    setUpdateHHAApis((prev) => ({
      ...prev,
      HHAExchangeAPIs: prev.HHAExchangeAPIs.filter((item) => item.id !== id),
    }));
    if (dataId) {
      setDeleteHHAAPIRow((prev) => [...prev, { Id: dataId }]);
    }
    setUpdatedRows((prev) => {
      const newHHAExchangeAPIs = new Set(prev.HHAExchangeAPIs);
      newHHAExchangeAPIs.delete(id);
      return { ...prev, HHAExchangeAPIs: newHHAExchangeAPIs };
    }); 
  };

  const handleHHAAPIsChange = (id, field, value) => {
    setUpdateHHAApis((prev) => {
      const updatedAPIs = prev.HHAExchangeAPIs.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };

          const initialAPI = initialHHAApis?.HHAExchangeAPIs?.find(
            (a) => a.id === id
          );
          if (item.Tested && item.Id && initialAPI) {
            const isSameAsInitial = areObjectsEqual(updatedItem, initialAPI); 
            if (!isSameAsInitial) {
              updatedItem.Tested = false; 
            }
          }

          return updatedItem;
        }
        return item;
      });

      const currentAPI = updatedAPIs.find((a) => a.id === id);
      const initialAPI = initialHHAApis?.HHAExchangeAPIs?.find(
        (a) => a.id === id
      );

      if (initialAPI && areObjectsEqual(currentAPI, initialAPI)) { 
        setUpdatedRows((prev) => {
          const newHHAExchangeAPIs = new Set(prev.HHAExchangeAPIs);
          newHHAExchangeAPIs.delete(id);
          return { ...prev, HHAExchangeAPIs: newHHAExchangeAPIs };
        });
      } else { 
        setUpdatedRows((prev) => ({
          ...prev,
          HHAExchangeAPIs: new Set([...prev.HHAExchangeAPIs, id]),
        }));
      }

      return { ...prev, HHAExchangeAPIs: updatedAPIs };
    });
  };

  const handleHHAExchangeAPIChange = (id, field, value) => {
    handleHHAAPIsChange(id, field, value);
  };

  const handleOfficesSelection = (
    id,
    selectedOffices,
    deletedOffices,
    parentId
  ) => {
    if (deletedOffices?.length > 0) {
      setDeleteOfficesAPI((prev) => [
        ...prev,
        ...deletedOffices.map((officeId) => ({
          Id: officeId,
          ParentId: parentId || id,
        })),
      ]);
    }

    setUpdateHHAApis((prev) => {
      const updatedAPIs = prev.HHAExchangeAPIs.map((item) => {
        if (item.id === id) {
          const updatedItem = {
            ...item,
            OfficeId: selectedOffices.map((officeId) => ({ Id: officeId })),
          };

          const initialAPI = initialHHAApis?.HHAExchangeAPIs?.find(
            (a) => a.id === id
          );
          if (item.Tested && item.Id && initialAPI) {
            const isSameAsInitial = areObjectsEqual(updatedItem, initialAPI); 
            if (!isSameAsInitial) {
              updatedItem.Tested = false; 
            }
          }

          return updatedItem;
        }
        return item;
      });

      const currentAPI = updatedAPIs.find((a) => a.id === id);
      const initialAPI = initialHHAApis?.HHAExchangeAPIs?.find(
        (a) => a.id === id
      );

      if (initialAPI && areObjectsEqual(currentAPI, initialAPI)) { 
        setUpdatedRows((prev) => {
          const newHHAExchangeAPIs = new Set(prev.HHAExchangeAPIs);
          newHHAExchangeAPIs.delete(id);
          return { ...prev, HHAExchangeAPIs: newHHAExchangeAPIs };
        });
      } else { 
        setUpdatedRows((prev) => ({
          ...prev,
          HHAExchangeAPIs: new Set([...prev.HHAExchangeAPIs, id]),
        }));
      }

      return { ...prev, HHAExchangeAPIs: updatedAPIs };
    });
  };

  const getAvailableOffices = () => {
    return officeList || [];
  };

  const onSubmit = async () => {
    const updatedHHAExchangeAPIs = updateHHAApis?.HHAExchangeAPIs?.filter(
      (item) => updatedRows.HHAExchangeAPIs.has(item.id) || item.Id === null
    );
    const updatedHHAReplication = updateHHAApis?.HHAReplication?.filter(
      (item) => updatedRows.HHAReplication.has(item.id) || item.Id === null
    );

    const payload = {
      HHAExchangeAPIs: updatedHHAExchangeAPIs || [],
      HHAReplication: updatedHHAReplication || [],
      DeleteHHAAPIRow,
      DeleteOfficesAPI,
      DeleteHHAReplicationRow,
      DeleteOffices,
      DeleteModules,
    };

    if (updatedHHAExchangeAPIs?.length > 0) {
      payload.HHAExchangeAPIs = updatedHHAExchangeAPIs.map((itp, index) => {
        const processValue = (val) => {
          if (!val) return "";
          const lastEqualIndex = val.lastIndexOf("=");
          const encryptedPart =
            lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
          const appendedPart =
            lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
          return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
        };

        const normalized = {
          Id: itp.Id || null,
          OfficeId: itp.OfficeId,
          WebServiceURL: itp.WebServiceURL?.trim(),
          AppName: itp.AppName?.trim(),
          AppKey: itp.AppKey && processValue(itp.AppKey.trim()),
          AppSecret: itp.AppSecret && processValue(itp.AppSecret.trim()),
          Tested: itp.Tested,
        };
 
        return normalized;
      });
    }

    if (updatedHHAReplication?.length > 0) {
      payload.HHAReplication = updatedHHAReplication.map((replica, index) => {
        const processValue = (val) => {
          if (!val) return "";
          const lastEqualIndex = val.lastIndexOf("=");
          const encryptedPart =
            lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
          const appendedPart =
            lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
          return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
        };

        const normalized = {
          Id: replica.Id || null,
          ModuleId: replica.ModuleId,
          OfficeId: replica.OfficeId,
          Hostname: replica.Hostname?.trim(),
          Database: replica.Database?.trim(),
          Username: replica.Username?.trim(),
          Password: replica.Password && processValue(replica.Password.trim()),
          DbType: replica.DbType,
          Port: replica.Port,
        }; 
        return normalized;
      });
    }


    dispatch(
      agencyHHAAddUpdate({
        id: AgencyId,
        formData: payload,
        buttonKey: `updateHHAApis-${AgencyId}`,
      })
    )
      .unwrap()
      .then(() => {
        console.log("HHA Save Success, Resetting State");
        getHHAApis();
        setDeleteHHAAPIRow([]);
        setDeleteOfficesAPI([]);
        setDeleteHHAReplicationRow([]);
        setDeleteOffices([]);
        setDeleteModules([]);
        setUpdatedRows({
          HHAExchangeAPIs: new Set(),
          HHAReplication: new Set(),
        });
        setTestApiErr({});
      })
      .catch((error) => {
        console.error("HHA Save Failed:", error);
      });
  };

  const testConnection = async (data) => {
    if (!hasRequiredFieldsForTestAPI(data)) {
      setTestApiErr((prev) => ({
        ...prev,
        [data.id]: "All required fields must be filled before testing",
      }));
      console.log("Test API Blocked: Required fields missing", {
        apiId: data.id,
      });
      return;
    }

    const processValue = (val) => {
      if (!val) return "";
      const lastEqualIndex = val.lastIndexOf("=");
      const encryptedPart =
        lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
      const appendedPart =
        lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
      return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
    };

    const processedData = {
      ...data,
      AppKey: data?.AppKey ? processValue(data.AppKey.trim()) : "",
      AppSecret: data?.AppSecret ? processValue(data.AppSecret.trim()) : "",
    };

    delete processedData.id;

    console.log("Test API Data Prepared:", processedData);

    try {
      await dispatch(
        TestHHAAExchange({
          data: processedData,
          buttonKey: `testHHAApis-${AgencyId}`,
        })
      )
        .unwrap()
        .then(() => {
          setUpdateHHAApis((prev) => ({
            ...prev,
            HHAExchangeAPIs: prev.HHAExchangeAPIs.map((item) =>
              item.id === data.id ? { ...item, Tested: true } : item
            ),
          }));
          setTestApiErr((prev) => ({ ...prev, [data.id]: "" }));
          console.log("Test API Success for API ID:", data.id);
        });
    } catch (error) {
      setTestApiErr((prev) => ({
        ...prev,
        [data.id]: error.message || "Test API Failed",
      }));
      console.error("Test API Failed for API ID:", data.id, error);
    }
  };

  const isEmptyHHAExchangeAPI = (api) => {
    return (
      (api.OfficeId?.length || 0) === 0 &&
      (api.WebServiceURL || "") === "" &&
      (api.AppName || "") === "" &&
      (api.AppKey || "") === "" &&
      (api.AppSecret || "") === ""
    );
  };
  const isEmptyHHAReplication = (replication) => {
    return (
      (replication.ModuleId?.length || 0) === 0 &&
      (replication.OfficeId?.length || 0) === 0 &&
      (replication.Hostname || "") === "" &&
      (replication.Database || "") === "" &&
      (replication.Username || "") === "" &&
      (replication.Password || "") === ""
    );
  };

  const hasChanges = useMemo(() => {
    if (!initialHHAApis) return false;

    const hasAPIChanges = updateHHAApis?.HHAExchangeAPIs?.some((api) => {
      const initialAPI = initialHHAApis?.HHAExchangeAPIs?.find(
        (a) => a.id === api.id
      );
      const isModified =
        !areObjectsEqual(api, initialAPI) ||
        updatedRows.HHAExchangeAPIs.has(api.id);

      console.log("HHAExchangeAPI Change Check:", {
        apiId: api.id,
        isModified,
        updatedRows: [...updatedRows.HHAExchangeAPIs],
      });

      return (
        (!initialAPI && !isEmptyHHAExchangeAPI(api)) ||
        (initialAPI && isModified)
      );
    });

    const hasReplicationChanges = updateHHAApis?.HHAReplication?.some(
      (replication) => {
        const initialReplication = initialHHAApis?.HHAReplication?.find(
          (r) => r.id === replication.id
        );
        const isModified =
          !areObjectsEqual(replication, initialReplication) ||
          updatedRows.HHAReplication.has(replication.id);

        console.log("HHAReplication Change Check:", {
          replicationId: replication.id,
          isModified,
          updatedRows: [...updatedRows.HHAReplication],
        });

        return (
          (!initialReplication && !isEmptyHHAReplication(replication)) ||
          (initialReplication && isModified)
        );
      }
    );

    console.log("hasChanges Debug:", {
      hasAPIChanges,
      hasReplicationChanges,
      DeleteHHAAPIRow: DeleteHHAAPIRow.length,
      DeleteOfficesAPI: DeleteOfficesAPI.length,
      DeleteHHAReplicationRow: DeleteHHAReplicationRow.length,
      DeleteOffices: DeleteOffices.length,
      DeleteModules: DeleteModules.length,
    });

    return (
      hasAPIChanges ||
      hasReplicationChanges ||
      DeleteHHAAPIRow.length > 0 ||
      DeleteOfficesAPI.length > 0 ||
      DeleteHHAReplicationRow.length > 0 ||
      DeleteOffices.length > 0 ||
      DeleteModules.length > 0
    );
  }, [
    updateHHAApis,
    DeleteHHAAPIRow,
    DeleteOfficesAPI,
    DeleteHHAReplicationRow,
    DeleteOffices,
    DeleteModules,
    updatedRows,
    initialHHAApis,
  ]);

  const HHATestAPICheck = updateHHAApis?.HHAExchangeAPIs?.some(
    (api) => api.Tested === false
  );
  const ReplicationTestAPICheck = updateHHAApis?.HHAReplication?.some(
    (replication) => replication.Tested === false
  );

  console.log("Test API Checks:", { HHATestAPICheck, ReplicationTestAPICheck });

  return (
    <>
      {loading["agencyHHA"] ? (
        <Loader />
      ) : (
        <div
          className={`tab-pane fade show ${
            activeTab === "homecare-tab" ? "active" : ""
          } `}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <h3 className="mt-3 ft-w600 heading-api-title text-dark ft-18">
              Home Care Management Software
            </h3>

            <div className="accordion-body px-0" id="hhaExchange">
              <h4 className="mt-2 font-medium text-[1.21875rem] text-theme-red mt-3">
                HHA Exchange API Details
              </h4>
              <div className=" ">
                <table className="table table-replicationd-etails mb-2">
                  <thead>
                    <tr>
                      <th width="14%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Office
                        </label>
                      </th>
                      <th width="10%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Web Service URL
                        </label>
                      </th>
                      <th width="10%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          App Name
                        </label>
                      </th>
                      <th width="10%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          App Key
                        </label>
                      </th>
                      <th width="12%" className="py-1 align-middle">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          App Secret
                        </label>
                      </th>
                      <th
                        width="14%"
                        className="py-1 text-center"
                        min-width="150px"
                      >
                        <button
                          aria-pressed="false"
                          data-target="hhaExchangeApiTable"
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
                    id="hhaExchangeApiTable"
                  >
                    <tr>
                      <td className="text-end p-2" colSpan={8}>
                        <button
                          type="button"
                          className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                          onClick={addHHAApis}
                        >
                          <i className="ri-add-line" /> Add
                        </button>
                      </td>
                    </tr>
                    {updateHHAApis?.HHAExchangeAPIs?.map((item) => {
                      // Collect all selected office IDs in other rows (except current)
                      const selectedOfficeIdsInOtherRows =
                        updateHHAApis.HHAExchangeAPIs.filter(
                          (api) => api.id !== item.id
                        ).flatMap((api) =>
                          (api.OfficeId || []).map((office) => office.Id)
                        );

                      // Filter out already selected offices
                      const availableOffices = getAvailableOffices().filter(
                        (office) =>
                          !selectedOfficeIdsInOtherRows.includes(office.Id)
                      );

                      return (
                        <tr key={item.id}>
                          <td className="relative w-64 min-w-[250px]">
                            <div className="select2-new">
                              <CustomMultiOfficeSelect
                                options={availableOffices.map((office) => ({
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
                                  item?.Id &&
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
                            <input
                              autoComplete="off"
                              type="text"
                              {...register(
                                `HHAExchangeAPIs.${item.id}.WebServiceURL`
                              )}
                              value={item?.WebServiceURL ?? ""}
                              onChange={(e) =>
                                handleHHAAPIsChange(
                                  item.id,
                                  "WebServiceURL",
                                  e.target.value
                                )
                              }
                              className="form-control form-control-sm w-100"
                              placeholder="Web Service URL"
                            />
                          </td>
                          <td>
                            <input
                              autoComplete="off"
                              type="text"
                              {...register(
                                `HHAExchangeAPIs.${item.id}.AppName`
                              )}
                              value={item?.AppName ?? ""}
                              onChange={(e) =>
                                handleHHAAPIsChange(
                                  item.id,
                                  "AppName",
                                  e.target.value
                                )
                              }
                              className="form-control form-control-sm w-100"
                              placeholder="App Name"
                            />
                          </td>
                          <td>
                            <input
                              autoComplete="off"
                              type="password"
                              {...register(`HHAExchangeAPIs.${item.id}.AppKey`)}
                              value={item?.AppKey ?? ""}
                              onChange={(e) =>
                                handleHHAAPIsChange(
                                  item.id,
                                  "AppKey",
                                  e.target.value
                                )
                              }
                              className="form-control form-control-sm w-100"
                              placeholder="App Key"
                            />
                          </td>
                          <td>
                            <input
                              autoComplete="off"
                              type="password"
                              {...register(
                                `HHAExchangeAPIs.${item.id}.AppSecret`
                              )}
                              value={item?.AppSecret ?? ""}
                              onChange={(e) =>
                                handleHHAAPIsChange(
                                  item.id,
                                  "AppSecret",
                                  e.target.value
                                )
                              }
                              className="form-control form-control-sm w-100"
                              placeholder="App Secret"
                            />
                          </td>
                          <td className="text-end">
                            <div className="flex gap-2 flex-wrap justify-end">
                              <button
                                type="button"
                                className="btn btn-info btn-info-new ft-12 btn-round btn-sm-new green-btn"
                                onClick={() => testConnection(item)}
                                disabled={
                                  isTestApiDisabled(item) || testbtnLoader
                                }
                              >
                                {testbtnLoader ? (
                                  <div className="flex items-center gap-1">
                                    <div
                                      className="spinner-border h-[15px] w-[15px] text-light"
                                      role="status"
                                    >
                                      <span className="sr-only">
                                        Loading...
                                      </span>
                                    </div>
                                    Test API
                                  </div>
                                ) : (
                                  <>
                                    <i className="ri-phone-find-line label-icon align-middle me-1" />{" "}
                                    Test API
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger ft-12 btn-round btn-sm-new green-btn text-nowrap"
                                onClick={() => removeHHAAPIs(item.id, item.Id)}
                              >
                                <i className="ri-delete-bin-fill label-icon align-middle me-1" />{" "}
                                Remove
                              </button>
                            </div>
                            {testApiErr[item.id] && (
                              <p className="text-nowrap mt-2 text-danger">
                                {testApiErr[item.id]}
                              </p>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {apiErrors.HHAExchangeAPIs && (
                <div className="invalid-feedback mt-0 block">
                  {apiErrors.HHAExchangeAPIs}
                </div>
              )}

              <HomeCareReplication
                register={register}
                updateHHAApis={updateHHAApis}
                setUpdateHHAApis={setUpdateHHAApis}
                modulesList={modulesList}
                apiErrors={apiErrors}
                setDeleteHHAReplicationRow={setDeleteHHAReplicationRow}
                setDeleteOffices={setDeleteOffices}
                setDeleteModules={setDeleteModules}
                updatedRows={updatedRows}
                setUpdatedRows={setUpdatedRows}
                initialHHAApis={initialHHAApis}
                testApiErr={testApiErr}
                setTestApiErr={setTestApiErr}
              />
            </div>
            <div className="col-12 mb-3 text-end">
              <ReusableButton
                type="submit"
                label="Save Home Care Management"
                isLoading={btnLoader}
                // isDisabled={
                //   btnLoader ||
                //   !hasChanges ||
                //   HHATestAPICheck ||
                //   ReplicationTestAPICheck
                // }
                className="btn btn-success btn-success-new ft-12 btn-sm-new green-btn"
              />
            </div>
          </form>
        </div>
      )}
    </>
  );
}
