import { useState, useMemo, useEffect, useCallback } from "react";
import {
  GoogleMap,
  InfoWindow,
  Marker,
  MarkerClusterer,
  useLoadScript,
} from "@react-google-maps/api";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useDispatch, useSelector } from "react-redux";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Loader from "../../../../Utility/Loader/Loader";
import {
  CaregiverCallLogs,
  CaregiversMessageSend,
  CaregiverTextLogs,
} from "../../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { yupResolver } from "@hookform/resolvers/yup";
import { SendmessageCaregiverSchema } from "../../../../FormsValidations/Validations";
import { useForm } from "react-hook-form";
import ConfirmationModal from "../../../../Utility/ConfirmationModal/ConfirmationModal";
import hospitalIcon from "../../../../assets/images/hospital-icon.png";
import MapView from "./MapView";
import SendMessageModal from "../SendMessageModal";

export default function CaregiverList({
  getCaregiverList,
  setFilterData,
  filterData,
  setSearchParams,
  searchParams,
  setSelectedCaregiverId,
  selectedCaregiverId,
  hasLocation,
}) {
  const dispatch = useDispatch();
  const [selected, setSelected] = useState([]);
  const [allSelected, setAllSelected] = useState(false);
  const [callLogModalOpen, setCallLogModalOpen] = useState(false);
  const [textLogModalOpen, setTextLogModalOpen] = useState(false);
  const [secureMessage, setSecureMessage] = useState(false);
  const [includeLink, setIncludeLink] = useState(false);
  const [callAgentIds, setCallAgentIds] = useState([]);

  const caregiverList = useSelector(
    (state) => state?.ai_staffing_agent?.get_caregiver_list
  );
  const caregiverCallLogsList = useSelector(
    (state) => state?.ai_staffing_agent?.Caregiver_Call_Logs
  );
  const caregiverTextLogsList = useSelector(
    (state) => state?.ai_staffing_agent?.Caregiver_Text_Logs
  );
  const caregiverLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.GetCaregiverList
  );
  const caregiverCallLogsLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.CaregiverCallLogs
  );
  const caregiverTextLogsLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.CaregiverTextLogs
  );
  const sendMessageLoading = useSelector(
    (state) => state.apiStatus?.loading?.caregiversMessageSend
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SendmessageCaregiverSchema),
    defaultValues: {
      message: "",
    },
  });

  const openCallLogModal = (CaregiverID) => {
    setSelectedCaregiverId(CaregiverID);
    setCallLogModalOpen(true);
  };

  const openTextLogModal = (CaregiverID) => {
    setSelectedCaregiverId(CaregiverID);
    setTextLogModalOpen(true);
  };

  const getCaregiverTextLogs = (data) => {
    const params = { CaregiverId: data?.CaregiverID, Page: data?.Page || 1 };
    dispatch(CaregiverTextLogs(params));
  };
  const getCaregiverCallLogs = (data) => {
    const params = { CaregiverId: data?.CaregiverID, Page: data?.Page || 1 };
    dispatch(CaregiverCallLogs(params));
  };

  useEffect(() => {
    if (callLogModalOpen && selectedCaregiverId) {
      getCaregiverCallLogs({ CaregiverID: selectedCaregiverId });
    }
  }, [callLogModalOpen, selectedCaregiverId]);

  useEffect(() => {
    if (textLogModalOpen && selectedCaregiverId) {
      getCaregiverTextLogs({ CaregiverID: selectedCaregiverId });
    }
  }, [textLogModalOpen, selectedCaregiverId]);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFilterData({
      ...filterData,
      [name]: value,
    });
  };

  const handlePageChange = (newPage) => {
    setFilterData((prevFilter) => {
      const updatedFilters = { ...prevFilter, Page: newPage };
      return updatedFilters;
    });

    setSearchParams((prevParams) => {
      const updatedParams = new URLSearchParams(prevParams);
      if (filterData["Page"]) {
        updatedParams.set("Page", newPage);
      }
      const paramsObject = {};
      updatedParams.forEach((value, key) => {
        paramsObject[key] = value;
      });
      getCaregiverList(paramsObject);
      return updatedParams;
    });
  };

  const handleCallLogPageChange = (newPage) => {
    const params = { CaregiverID: selectedCaregiverId, Page: newPage };
    getCaregiverCallLogs(params);
  };
  const handleTextLogPageChange = (newPage) => {
    const params = { CaregiverID: selectedCaregiverId, Page: newPage };
    getCaregiverTextLogs(params);
  };

  const handleSearchFilter = async () => {
    const newParams = {};
    Object.keys(filterData).forEach((key) => {
      const value = filterData[key];
      if (value && Array.isArray(value) && value.length > 0) {
        newParams[key] = value.join(",");
      } else if (value && !Array.isArray(value)) {
        newParams[key] = value;
      }
    });
    if ("Page" in filterData) newParams["Page"] = 1;
    await setSearchParams(newParams);
    getCaregiverList(newParams);
  };

  const handleReset = () => {
    setSearchParams((prevParams) => {
      const params = new URLSearchParams(prevParams);
      params.delete("Search");
      params.delete("Page");
      return Object.fromEntries(params.entries());
    });
    setFilterData((prev) => {
      const { Search, Page, ...rest } = prev;
      getCaregiverList(rest);
      return rest;
    });
  };

  const handleSelectAll = () => {
    const rows = caregiverList?.data || [];
    if (allSelected) {
      setSelected([]);
      setAllSelected(false);
    } else {
      const allIndexes = rows.map((_, i) => i);
      setSelected(allIndexes);
      setAllSelected(allIndexes.length > 0);
    }
  };

  const handleItemCheck = (index) => {
    let updated;
    if (selected.includes(index)) {
      updated = selected.filter((i) => i !== index);
    } else {
      updated = [...selected, index];
    }
    setSelected(updated);
    const totalRows = caregiverList?.data?.length || 0;
    setAllSelected(updated.length === totalRows && totalRows > 0);
  };

  const handleSendMessage = async (values) => {
    const { message } = values;
    const idsFromSelected =
      caregiverList?.data
        ?.map((c, idx) => (selected.includes(idx) ? c.CaregiverID : null))
        .filter(Boolean) || [];
    const caregiverIds =
      idsFromSelected.length > 0
        ? idsFromSelected
        : selectedCaregiverId
        ? [selectedCaregiverId]
        : [];
    const trimmedMessage = message.trim();
    const payload = {
      CaregiverId: caregiverIds,
      Message: trimmedMessage,
      SecureMessage: secureMessage,
      IncludeLink: includeLink,
      Type: "text",
    };
    try {
      await dispatch(
        CaregiversMessageSend({
          data: payload,
          buttonKey: "caregiversMessageSend",
        })
      ).unwrap();
      document.getElementById("sendMessageList-close")?.click();
      document.getElementById("close-caregiverCallAgentModal")?.click();
      reset();
      setSecureMessage(true);
      setIncludeLink(false);
      setSelectedCaregiverId(null);
      setSelected([]);
      setAllSelected(false);
    } catch (err) {
      console.error("Caregiver message send failed:", err);
    }
  };

  const { Page, ...getParams } = Object.fromEntries(searchParams.entries());

  return (
    <>
      {hasLocation && (
        <div className="row mb-5">
          <div className="col-7">
            <div id="panel">
              <div className="bg-light mb-2 p-2">
                <span className="fw-semibold">Caregiver List</span>
              </div>
              <div className="flex gap-4 mb-1">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  name="Search"
                  value={filterData?.Search || ""}
                  onChange={handleChange}
                  placeholder="Search here"
                  aria-label="Search here"
                  aria-describedby="basic-addon1"
                />
                <div className="flex gap-2">
                  <button
                    className="btn btn-primary btn-sm btn-padding fs-13"
                    id="basic-addon1"
                    type="button"
                    onClick={() => handleSearchFilter()}
                  >
                    Search
                  </button>
                  <button
                    className="btn btn-sm fs-13 btn-danger"
                    id="basic-addon1"
                    onClick={() => handleReset()}
                  >
                    Clear
                  </button>
                </div>
              </div>
              <div className="row justify-between gap-3 my-3 mx-2">
                <button
                  className="col-auto SelectBtn px-2 bg-light"
                  type="button"
                  onClick={handleSelectAll}
                  fdprocessedid="xae42"
                >
                  {allSelected ? "Deselect All" : "Select All"}
                </button>

                <div className="col-auto flex gap-2">
                  <button
                    className="col-auto btn-info btn text-white btn-padding btn-info-new rounded"
                    data-bs-toggle="modal"
                    data-bs-target="#caregiverCallAgentModal"
                    disabled={selected.length === 0}
                    onClick={(e) => {
                      const idsFromSelected =
                        caregiverList?.data
                          ?.map((c, idx) =>
                            selected.includes(idx) ? c.CaregiverID : null
                          )
                          .filter(Boolean) || [];
                      if (!idsFromSelected.length) {
                        e.preventDefault();
                        e.stopPropagation();
                        alert("Please select at least one caregiver.");
                        return;
                      }

                      setCallAgentIds(idsFromSelected);
                    }}
                  >
                    AI Call Agent
                  </button>
                  <button
                    className="col-auto btn-info btn text-white btn-padding btn-info-new rounded"
                    data-bs-toggle="modal"
                    data-bs-target="#sendMessageList"
                    disabled={selected.length === 0}
                    onClick={(e) => {
                      const idsFromSelected =
                        caregiverList?.data
                          ?.map((c, idx) =>
                            selected.includes(idx) ? c.CaregiverID : null
                          )
                          .filter(Boolean) || [];
                      if (!idsFromSelected.length) {
                        e.preventDefault();
                        e.stopPropagation();
                        alert("Please select at least one caregiver.");
                        return;
                      }

                      setSelectedCaregiverId(idsFromSelected);
                    }}
                  >
                    Send Message
                  </button>
                </div>
              </div>
              <div id="markerlist">
                <table className="table table-bordered table-striped table-hover table-responsive">
                  <thead className="table-light">
                    <tr>
                      <th>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={allSelected}
                          onChange={handleSelectAll}
                        />{" "}
                      </th>
                      <th>Actions</th>
                      <th>Code</th>
                      <th>Name</th>
                      <th>ZIP</th>
                      <th>Mobile</th>
                      <th>Distance</th>
                      <th>Phone</th>
                      <th>Gender</th>
                      <th>Language</th>
                      <th>Employment Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {caregiverLoading ? (
                      <tr className="relative h-[50vh]">
                        <Loader />
                      </tr>
                    ) : caregiverList?.data?.length > 0 ? (
                      caregiverList?.data?.map((item, index) => (
                        <tr key={index}>
                          <td>
                            <input
                              type="checkbox"
                              className="form-check-input"
                              value={item.FullName}
                              name="selectedPhotos"
                              checked={selected.includes(index)}
                              onChange={() => handleItemCheck(index)}
                            />
                          </td>
                          <td>
                            <div className="d-flex  gap-1">
                              <button
                                type="button"
                                className="btn btn-sm btn-success"
                                data-bs-toggle="modal"
                                data-bs-target="#sendMessageList"
                                data-tooltip="Send Message"
                                onClick={() =>
                                  setSelectedCaregiverId(item.CaregiverID)
                                }
                              >
                                <i className="ri-send-plane-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#caregiverCallAgentModal"
                                data-tooltip="AI Call Agent"
                                onClick={() => {
                                  setCallAgentIds([item.CaregiverID]);
                                }}
                              >
                                <i className="ri-robot-2-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                data-bs-toggle="modal"
                                data-bs-target="#calllog"
                                onClick={() =>
                                  openCallLogModal(item.CaregiverID)
                                }
                                data-tooltip="Call Logs"
                              >
                                <i className="ri-phone-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-warning"
                                data-bs-toggle="modal"
                                data-bs-target="#textlog"
                                onClick={() =>
                                  openTextLogModal(item.CaregiverID)
                                }
                                data-tooltip="Text Logs"
                              >
                                <i className="ri-message-2-line" />
                              </button>
                            </div>
                          </td>
                          <td className="p-1 text-[12px]">{item.Code}</td>
                          <td className="p-1 text-[12px]">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: item.FullName,
                              }}
                              className="w-full max-w-full flex flex-col whitespace-pre"
                            />
                          </td>
                          <td className="px-1 text-[12px]">{item.ZipCode}</td>
                          <td className="px-1 text-[12px] text-nowrap">
                            {item.Mobile}
                          </td>
                          <td className="px-1 text-[12px] text-nowrap">
                            {item.Distance}
                          </td>
                          <td className="text-[12px] text-nowrap px-1">
                            {item.Phone}
                          </td>
                          <td className="text-[12px] px-1">{item.Gender}</td>
                          <td className="text-[12px] px-1">{item.Language}</td>
                          <td className="text-[12px] px-1">
                            {item.EmploymentType}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <NoDataFound
                        colSpan={11}
                        content={"No Caregiver Found"}
                      />
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <Pagination
              handlePageChange={handlePageChange}
              totalResults={caregiverList?.total}
              listingData={caregiverList?.data}
              totalPages={caregiverList?.totalPages}
              currentPage={caregiverList?.currentPage}
            />
          </div>

          <div className="col-5">
            <MapView
              caregiverList={caregiverList}
              filterData={filterData}
              setFilterData={setFilterData}
              getCaregiverList={getCaregiverList}
              setSelectedCaregiverId={setSelectedCaregiverId}
              setCallAgentIds={setCallAgentIds}
            />
          </div>
        </div>
      )}
      {/* send message to caregiver  */}

      <div className="modal fade" id="textlog" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered w-600">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-light">
              <h5 className="modal-title text-white">Text Logs</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                onClick={() => {
                  setTextLogModalOpen(false);
                  setSelectedCaregiverId(null);
                }}
              />
            </div>
            <div className="modal-body">
              {caregiverTextLogsLoading ? (
                <div className="relative h-[150px]">
                  <Loader />
                </div>
              ) : caregiverTextLogsList?.data?.length > 0 ? (
                <>
                  <div className="mb-3 border-bottom pb-2">
                    <strong>
                      {caregiverTextLogsList?.caregiverInfo?.FullName}{" "}
                      {caregiverTextLogsList?.caregiverInfo?.CaregiverID &&
                        "(" +
                          caregiverTextLogsList?.caregiverInfo?.CaregiverID +
                          ")"}
                    </strong>{" "}
                    — Code: {caregiverTextLogsList?.caregiverInfo?.Code}
                    <div className="small text-muted">
                      Phone: {caregiverTextLogsList?.caregiverInfo?.Phone} |
                      ZIP: {caregiverTextLogsList?.caregiverInfo?.ZipCode}
                    </div>
                  </div>
                  <div className="list-group">
                    {caregiverTextLogsList?.data?.map((log, idx) => (
                      <div key={idx} className="list-group-item">
                        <div className="d-flex justify-content-between items-center">
                          <span>
                            <strong>Sent:</strong> {log.date}
                          </span>
                          <span
                            className={`badge btn-sm btn bg-${log.statusBadge}`}
                          >
                            {log.statusLabel}
                          </span>
                        </div>
                        <div className="mt-1 text-break">“{log.message}”</div>
                      </div>
                    ))}
                  </div>
                  <Pagination
                    totalResults={caregiverTextLogsList?.total}
                    listingData={caregiverTextLogsList?.data}
                    handlePageChange={handleTextLogPageChange}
                    totalPages={caregiverTextLogsList?.totalPages}
                    currentPage={caregiverTextLogsList?.currentPage}
                  />
                </>
              ) : (
                <div className="flex justify-center">
                  <NoDataFound />
                </div>
              )}
            </div>
            <div className="modal-footer d-block bg-light pt-2 pb-2">
              <div className="text-end">
                <button
                  type="button"
                  className="btn btn-danger btn-sm fs-13 px-3 ms-1"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="calllog" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered w-600">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-light">
              <h5 className="modal-title text-white">Call Logs</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                onClick={() => {
                  setCallLogModalOpen(false);
                  setSelectedCaregiverId(null);
                }}
              />
            </div>
            <div className="modal-body">
              {caregiverCallLogsLoading ? (
                <div className="relative h-[150px]">
                  <Loader />
                </div>
              ) : caregiverCallLogsList?.data?.length > 0 ? (
                <>
                  <div className="mb-3 border-bottom pb-2">
                    <strong>
                      {caregiverCallLogsList?.caregiverInfo?.FullName}{" "}
                      {caregiverCallLogsList?.caregiverInfo?.CaregiverID &&
                        "(" +
                          caregiverCallLogsList?.caregiverInfo?.CaregiverID +
                          ")"}
                    </strong>{" "}
                    — Code: {caregiverCallLogsList?.caregiverInfo?.Code}
                    <div className="small text-muted">
                      Phone: {caregiverCallLogsList?.caregiverInfo?.Phone} |
                      ZIP: {caregiverCallLogsList?.caregiverInfo?.ZipCode}
                    </div>
                  </div>
                  <div className="list-group">
                    {caregiverCallLogsList?.data?.map((log, idx) => (
                      <div key={idx} className="list-group-item">
                        <div className="d-flex justify-content-between items-center">
                          <span>
                            <strong>Sent:</strong> {log.date}
                          </span>
                          <span
                            className={`badge btn-sm btn bg-${log.statusBadge}`}
                          >
                            {log.statusLabel}
                          </span>
                        </div>

                        <div>Duration: {log.duration}</div>
                      </div>
                    ))}
                  </div>
                  <Pagination
                    totalResults={caregiverCallLogsList?.total}
                    listingData={caregiverCallLogsList?.data}
                    handlePageChange={handleCallLogPageChange}
                    totalPages={caregiverCallLogsList?.totalPages}
                    currentPage={caregiverCallLogsList?.currentPage}
                  />
                </>
              ) : (
                <div className="flex justify-center">
                  <NoDataFound />
                </div>
              )}
            </div>
            <div className="modal-footer d-block bg-light pt-2 pb-2">
              <div className="text-end">
                <button
                  type="button"
                  className="btn btn-danger btn-sm fs-13 px-3 ms-1"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {console.log("callAgentIds", caregiverList)}
      <ConfirmationModal
        id="caregiver-call-agent"
        modalId="caregiverCallAgentModal"
        entityId={{
          ...(allSelected
            ? { ...getParams, TabType: 1, IsSelectedAll: true }
            : ""),
          CaregiverId: callAgentIds,

          Type: "call",
        }}
        entityName={
          callAgentIds?.length > 1
            ? `${callAgentIds.length} caregivers`
            : "this caregiver"
        }
        title="AI Call Agent"
        message={
          callAgentIds?.length > 1
            ? `Do you want to start AI calls for ${
                allSelected ? caregiverList?.total : callAgentIds.length
              } caregivers?`
            : "Do you want to start an AI call for this caregiver?"
        }
        action={CaregiversMessageSend}
        payloadKey="data"
        buttonKey="caregiversCallAgent"
        confirmButtonText="Yes"
        cancelButtonText="No"
        confirmButtonClass="btn btn-primary btn-primary-new btn-padding"
        cancelButtonClass="btn btn-danger btn-danger-new btn-padding"
        handleSelectAll={handleSelectAll}
      />
      <SendMessageModal
        modalId="sendMessageList"
        selectedCaregiverId={selectedCaregiverId}
        setSelectedCaregiverId={setSelectedCaregiverId}
        handleSelectAll={handleSelectAll}
        searchParams={
          allSelected ? { ...getParams, TabType: 1, IsSelectedAll: true } : ""
        }
      />
    </>
  );
}
