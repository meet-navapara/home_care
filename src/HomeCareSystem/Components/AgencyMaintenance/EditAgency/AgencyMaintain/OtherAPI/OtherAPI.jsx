import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import Loader from "../../../../../../Utility/Loader/Loader";
import {
  agencyOther,
  agencyOtherAddUpdate,
} from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/OtherAPIThunks";
import { EncryptData } from "../../../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../../../Utility/EncryptDecryptData/SafeDecrypt";
import { generateId } from "../../../../../../Utility/GenerateId/GenerateId";
import { TestHHAAExchange } from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/HomeCareThunks";
import ReusableButton from "../../../../../../Utility/GloballyButton/ReusableButton";

export default function OtherAPI({ activeTab }) {
  const { register, handleSubmit } = useForm();
  const [showDropdown, setShowDropdown] = useState(true);
  const AgencyId = useParams()?.id;

  const { loading, otherapi } = useSelector((state) => state.AgencyTab);
  const dispatch = useDispatch();

  const apiErrors = useSelector(
    (state) => state.apiStatus.error?.["otherAddUpdate"] || {}
  );
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.["otherAddUpdate"]
  );
  const testbtnLoader = useSelector(
    (state) => state.apiStatus.loading?.[`testOtherAPI-${AgencyId}`]
  );

  const [updateOtherApis, setUpdateOtherApis] = useState({});
  const [deleteOtherAPIRow, setDeleteOtherAPIRow] = useState([]);
  const [updatedRows, setUpdatedRows] = useState(new Set());
  const [initialOtherApis, setInitialOtherApis] = useState(null);
  const [testApiErr, setTestApiErr] = useState({});

  const handleToggle = () => {
    setUpdateOtherApis((prev) => ({
      ...prev,
      IsOtherAPIs: !prev.IsOtherAPIs,
      APIs: !prev.IsOtherAPIs ? prev.APIs : [],
    }));
    if (updateOtherApis?.IsOtherAPIs) {
      setUpdatedRows(new Set());
    } else {
      setUpdatedRows((prev) => new Set([...prev, "IsOtherAPIs"]));
    } 
  };

  const getAgencyId = async () => {
    dispatch(agencyOther(AgencyId)).unwrap();
  };

  useEffect(() => {
    getAgencyId();
  }, [AgencyId]);

  useEffect(() => {
    const updatedData = {
      ...otherapi,
      APIs: (otherapi?.APIs || []).map((apiObj) => ({
        ...apiObj,
        id: apiObj.id || generateId(),
        Tested: apiObj.Id ? true : false, // Assume existing APIs are tested
      })),
    };
    if (!updatedData.APIs.length && updatedData.IsOtherAPIs) {
      updatedData.APIs = [
        {
          id: generateId(),
          Id: null,
          APIName: "",
          APIKey: "",
          APIPassword: "",
          EndpointURL: "",
          Tested: false,
        },
      ];
    } 
    setUpdateOtherApis(updatedData);
    setInitialOtherApis(updatedData);
    setUpdatedRows(new Set());
  }, [otherapi]);

  const addOtherApis = () => {
    const newId = generateId();
    setUpdateOtherApis((prev) => ({
      ...prev,
      APIs: [
        ...(Array.isArray(prev.APIs) ? prev.APIs : []),
        {
          id: newId,
          Id: null,
          APIName: "",
          APIKey: "",
          APIPassword: "",
          EndpointURL: "",
          Tested: false,
        },
      ],
    }));
    setUpdatedRows((prev) => new Set([...prev, newId])); 
  };

  const removeOtherAPIs = (id) => {
    setUpdateOtherApis((prev) => {
      const apiToRemove = prev.APIs.find((item) => item.id === id);
      if (apiToRemove && apiToRemove.Id) {
        setDeleteOtherAPIRow((prev) => [...prev, { Id: apiToRemove.Id }]);
      }
      return {
        ...prev,
        APIs: prev.APIs.filter((item) => item.id !== id),
      };
    });
    setUpdatedRows((prev) => {
      const newRows = new Set(prev);
      newRows.delete(id);
      return newRows;
    }); 
  };

  const areObjectsEqual = (current, initial) => {
    if (!initial) return false;
    const fields = ["APIName", "APIKey", "APIPassword", "EndpointURL"];
    for (const field of fields) {
      const currentValue = current[field] ? String(current[field]).trim() : "";
      const initialValue = initial[field] ? String(initial[field]).trim() : "";
      if (currentValue !== initialValue) { 
        return false;
      }
    }
    return true;
  };

  const hasRequiredFieldsForTestAPI = (api) => {
    if (!api) return false;
    const hasAPIName = !!(api.APIName && api.APIName.trim());
    const hasAPIKey = !!(api.APIKey && api.APIKey.trim());
    const hasAPIPassword = !!(api.APIPassword && api.APIPassword.trim());
    const hasEndpointURL = !!(api.EndpointURL && api.EndpointURL.trim());
  
    return hasAPIName && hasAPIKey && hasAPIPassword && hasEndpointURL;
  };

  const isTestApiDisabled = (api) => {
    const requiredFields = hasRequiredFieldsForTestAPI(api);
    const initialAPI = initialOtherApis?.APIs?.find((a) => a.id === api.id);
    const apiChanges = !areObjectsEqual(api, initialAPI);
    const isTested = api?.Tested;

    

    return !requiredFields || (!apiChanges && initialAPI) || isTested;
  };

  const handleOtherAPIsChange = (id, field, value) => {
    setUpdateOtherApis((prev) => {
      const updatedAPIs = prev.APIs.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          const initialAPI = initialOtherApis?.APIs?.find((a) => a.id === id);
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
      const initialAPI = initialOtherApis?.APIs?.find((a) => a.id === id);

      if (initialAPI && areObjectsEqual(currentAPI, initialAPI)) { 
        setUpdatedRows((prev) => {
          const newRows = new Set(prev);
          newRows.delete(id);
          return newRows;
        });
      } else { 
        setUpdatedRows((prev) => new Set([...prev, id]));
      }
      return { ...prev, APIs: updatedAPIs };
    });
  };

  const onSubmit = async () => {
    const processValue = (val) => {
      if (!val) return "";
      const lastEqualIndex = val.lastIndexOf("=");
      const encryptedPart =
        lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
      const appendedPart =
        lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
      return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
    };

    const updatedAPIs = updateOtherApis?.APIs?.filter(
      (item) => updatedRows.has(item.id) || item.Id === null
    );

    const payload = {
      IsOtherAPIs: updateOtherApis?.IsOtherAPIs,
      APIs: updatedAPIs || [],
      DeleteOtherAPIRow: deleteOtherAPIRow,
    };

    if (updatedAPIs?.length > 0) {
      payload.APIs = updatedAPIs.map((itp, index) => {
        const normalized = {
          Id: itp.Id || null,
          APIName: itp.APIName?.trim(),
          APIKey: itp.APIKey && processValue(itp.APIKey.trim()),
          APIPassword: itp.APIPassword && processValue(itp.APIPassword.trim()),
          EndpointURL: itp.EndpointURL?.trim(),
          Tested: itp.Tested,
        }; 
        return normalized;
      });
    }

    dispatch(
      agencyOtherAddUpdate({
        id: AgencyId,
        formData: payload,
        buttonKey: "otherAddUpdate",
      })
    )
      .unwrap()
      .then(() => { 
        getAgencyId();
        setDeleteOtherAPIRow([]);
        setUpdatedRows(new Set());
        setTestApiErr({});
      })
      .catch((error) => {
        console.error("OtherAPI Save Failed:", error);
      });
  };

  const testConnection = async (data) => {
    if (!hasRequiredFieldsForTestAPI(data)) {
      setTestApiErr((prev) => ({
        ...prev,
        [data.id]: "All required fields must be filled before testing",
      }));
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
      APIKey: data?.APIKey ? processValue(data.APIKey.trim()) : "",
      APIPassword: data?.APIPassword
        ? processValue(data.APIPassword.trim())
        : "",
    };

    delete processedData.id;
    delete processedData.Tested;
 

    try {
      await dispatch(
        TestHHAAExchange({
          data: processedData,
          buttonKey: `testOtherAPI-${AgencyId}`,
        })
      )
        .unwrap()
        .then(() => {
          setUpdateOtherApis((prev) => ({
            ...prev,
            APIs: prev.APIs.map((item) =>
              item.id === data.id ? { ...item, Tested: true } : item
            ),
          }));
          setTestApiErr((prev) => ({ ...prev, [data.id]: "" })); 
        });
    } catch (error) {
      setTestApiErr((prev) => ({
        ...prev,
        [data.id]: error.message || "Test API Failed",
      }));
      console.error("Test API Failed for API ID:", data.id, error);
    }
  };

  const isEmptyOtherAPI = (api) => {
    return (
      (api.APIName || "") === "" &&
      (api.APIKey || "") === "" &&
      (api.APIPassword || "") === "" &&
      (api.EndpointURL || "") === ""
    );
  };

  const hasChanges = useMemo(() => {
    if (!initialOtherApis) return false;

    const hasAPIChanges = updateOtherApis?.APIs?.some((api) => {
      const initialAPI = initialOtherApis?.APIs?.find((a) => a.id === api.id);
      const isModified =
        !areObjectsEqual(api, initialAPI) || updatedRows.has(api.id);
      return (
        (!initialAPI && !isEmptyOtherAPI(api)) || (initialAPI && isModified)
      );
    });

    const isOtherAPIsChanged =
      updateOtherApis?.IsOtherAPIs !== initialOtherApis?.IsOtherAPIs;

    return (
      hasAPIChanges ||
      isOtherAPIsChanged ||
      deleteOtherAPIRow.length > 0 ||
      updatedRows.has("IsOtherAPIs")
    );
  }, [updateOtherApis, deleteOtherAPIRow, updatedRows, initialOtherApis]);

  const otherTestAPICheck = updateOtherApis?.APIs?.some(
    (api) => api.Tested === false
  );
 

  return (
    <>
      {loading["agencyOther"] ? (
        <Loader />
      ) : (
        <div
          className={`tab-pane fade show ${
            activeTab === "otherApi-tab" ? "active" : ""
          } `}
          id="otherApi-tab-pane"
          role="tabpanel"
          aria-labelledby="otherApi-tab"
          tabIndex={0}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row mt-4 mb-2 align-items-center">
              <div className="col-auto">
                <h3 className="mb-0 ft-w600 text-dark ft-18">Other API’s</h3>
              </div>
              <div className="col-auto">
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    autoComplete="off"
                    type="checkbox"
                    className="sr-only peer"
                    checked={updateOtherApis?.IsOtherAPIs}
                    onChange={handleToggle}
                  />
                  <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
                  <span className="ms-2 text-sm font-medium text-dark">
                    {updateOtherApis?.IsOtherAPIs ? "Yes" : "No"}
                  </span>
                </label>
              </div>
            </div>
            {updateOtherApis?.IsOtherAPIs && (
              <div className="accordion-body px-0 mb-0" id="otherApi">
                <div className="table-responsive">
                  <table className="table table-replicationd-etails mb-2">
                    <thead>
                      <tr>
                        <th width="12%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            API Name
                          </label>
                        </th>
                        <th width="12%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            API Key
                          </label>
                        </th>
                        <th width="12%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            API Password
                          </label>
                        </th>
                        <th width="12%" className="py-1 align-middle">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Endpoint URL
                          </label>
                        </th>
                        <th
                          width="8%"
                          className="py-1 text-center"
                          min-width="150px"
                        >
                          <button
                            aria-pressed="false"
                            data-target="otherApiTable"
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
                      id="otherApiTable"
                    >
                      <tr>
                        <td className="text-end p-2" colSpan={6}>
                          <button
                            type="button"
                            className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                            onClick={addOtherApis}
                          >
                            <i className="ri-add-line" /> Add
                          </button>
                        </td>
                      </tr>
                      {updateOtherApis?.APIs?.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <input
                              autoComplete="off"
                              type="text"
                              {...register(`APIs.${item.id}.APIName`)}
                              value={item?.APIName ?? ""}
                              onChange={(e) =>
                                handleOtherAPIsChange(
                                  item.id,
                                  "APIName",
                                  e.target.value
                                )
                              }
                              className="form-control form-control-sm w-100"
                              placeholder="API Name"
                            />
                          </td>
                          <td>
                            <input
                              autoComplete="off"
                              type="password"
                              {...register(`APIs.${item.id}.APIKey`)}
                              value={item?.APIKey ?? ""}
                              onChange={(e) =>
                                handleOtherAPIsChange(
                                  item.id,
                                  "APIKey",
                                  e.target.value
                                )
                              }
                              className="form-control form-control-sm w-100"
                              placeholder="API Key"
                            />
                          </td>
                          <td>
                            <input
                              autoComplete="off"
                              type="password"
                              {...register(`APIs.${item.id}.APIPassword`)}
                              value={item?.APIPassword ?? ""}
                              onChange={(e) =>
                                handleOtherAPIsChange(
                                  item.id,
                                  "APIPassword",
                                  e.target.value
                                )
                              }
                              className="form-control form-control-sm w-100"
                              placeholder="API Password"
                            />
                          </td>
                          <td>
                            <input
                              autoComplete="off"
                              type="text"
                              {...register(`APIs.${item.id}.EndpointURL`)}
                              value={item?.EndpointURL ?? ""}
                              onChange={(e) =>
                                handleOtherAPIsChange(
                                  item.id,
                                  "EndpointURL",
                                  e.target.value
                                )
                              }
                              className="form-control form-control-sm w-100"
                              placeholder="Endpoint URL"
                            />
                          </td>
                          <td className="text-end">
                            <div className="flex justify-end items-center">
                              <button
                                type="button"
                                className="me-2 text-nowrap btn btn-info btn-info-new ft-12 btn-round btn-sm-new green-btn"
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
                                className="btn text-nowrap btn-danger ft-12 btn-round btn-sm-new green-btn"
                                onClick={() => removeOtherAPIs(item.id)}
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
                      ))}
                    </tbody>
                  </table>
                </div>
                {apiErrors.APIs && (
                  <p>
                    <div className="invalid-feedback block">
                      {apiErrors.APIs}
                    </div>
                  </p>
                )}
              </div>
            )}
            <div className="col-12 mb-3 text-end">
              <ReusableButton
                type="submit"
                label="Save Other APIs"
                isLoading={btnLoader}
                isDisabled={btnLoader || !hasChanges || otherTestAPICheck}
                className="btn btn-success btn-success-new ft-12 btn-sm-new green-btn"
              />
            </div>
          </form>
        </div>
      )}
    </>
  );
}
