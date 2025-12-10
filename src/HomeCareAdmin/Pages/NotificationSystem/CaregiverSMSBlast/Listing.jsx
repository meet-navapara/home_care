import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Loader from "../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import {
  ComplianceSMSCopy,
  ComplianceSMSCreateNewQueue,
  ComplianceSMSDelete,
  ComplianceSMSStartQueue,
  ComplianceSMSStopQueue,
  copyBlast,
  copyBlastEmail,
  CopyPatientSMS,
  CreateBlast,
  CreateBlastEmail,
  CreatePatientSMSCreateQueue,
  CreatePatientSMSStartQueue,
  CreatePatientSMSStopQueue,
  deleteBlastData,
  deleteBlastEmail,
  DeletePatientSMS,
  QueuesDelete,
  QueuesStop,
  StartBlast,
  StartBlastEmail,
  StopBlast,
  StopBlastEmail,
  TimesheetSMSCopy,
  TimesheetSMSCreateNewQueue,
  TimesheetSMSDelete,
  TimesheetSMSStartQueue,
  TimesheetSMSStopQueue,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useDispatch, useSelector } from "react-redux";
import DeleteCaregiverBlast from "./DeleteCaregiverBlast";
import bootstrapBundleMin from "bootstrap/dist/js/bootstrap.bundle.min";
import CaregiverSmsBlastLog from "./CaregiverSmsBlastLog";
import CopyConfirmation from "./CopyConfirmation";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";

export default function Listing({
  data,
  loading,
  refreshData,
  isEmailBlast,
  isPatientSMSBlast,
  isComplianceSMSBlast,
  isTimesheetSMSBlast,
  isSetupQueues,
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const [deleteTemplateId, setDeleteTemplateId] = useState({
    id: null,
    name: "",
  });
  const [selectedLogId, setSelectedLogId] = useState(null);
  const [copyBlastId, setCopyBlastId] = useState(null);

  const hasData = Array.isArray(data?.data) && data?.data.length > 0;

  const handleDelete = (id, name) => {
    setDeleteTemplateId({ id, name });
    const deleteModal = new bootstrapBundleMin.Modal(
      document.getElementById("caregiver-sms-blast-delete")
    );
    deleteModal.show();
  };

  const btnLoader = useSelector(
    (state) =>
      deleteTemplateId &&
      state.apiStatus.loading[`delete-blast-${deleteTemplateId}`]
  );

  const confirmDelete = async () => {
    if (deleteTemplateId) {
      const buttonKey = `delete-blast-${deleteTemplateId}`;
      const deleteThunk = isEmailBlast
        ? deleteBlastEmail
        : isPatientSMSBlast
        ? DeletePatientSMS
        : isComplianceSMSBlast
        ? ComplianceSMSDelete
        : isTimesheetSMSBlast
        ? TimesheetSMSDelete
        : isSetupQueues
        ? QueuesDelete
        : deleteBlastData;
      await dispatch(deleteThunk({ id: deleteTemplateId.id, buttonKey }));
      setDeleteTemplateId(null);
      refreshData();
      const deleteModal = bootstrapBundleMin.Modal.getInstance(
        document.getElementById("caregiver-sms-blast-delete")
      );
      deleteModal.hide();
    }
  };

  const handleCopy = (id) => {
    setCopyBlastId(id);
    const copyModal = new bootstrapBundleMin.Modal(
      document.getElementById("caregiverSmsBlastCopy")
    );
    copyModal.show();
  };

  const confirmCopy = async () => {
    if (copyBlastId) {
      const buttonKey = `copy-blast-${copyBlastId}`;
      const copyThunk = isEmailBlast
        ? copyBlastEmail
        : isPatientSMSBlast
        ? CopyPatientSMS
        : isComplianceSMSBlast
        ? ComplianceSMSCopy
        : isTimesheetSMSBlast
        ? TimesheetSMSCopy
        : copyBlast;
      await dispatch(copyThunk({ id: copyBlastId, buttonKey })).unwrap();
      refreshData();
      setCopyBlastId(null);
      const copyModal = bootstrapBundleMin.Modal.getInstance(
        document.getElementById("caregiverSmsBlastCopy")
      );
      copyModal.hide();
    }
  };

  const getBlastThunks = () => {
    if (isEmailBlast) {
      return {
        create: CreateBlastEmail,
        start: StartBlastEmail,
        stop: StopBlastEmail,
      };
    } else if (isPatientSMSBlast) {
      return {
        create: CreatePatientSMSCreateQueue,
        start: CreatePatientSMSStartQueue,
        stop: CreatePatientSMSStopQueue,
      };
    } else if (isComplianceSMSBlast) {
      return {
        create: "",
        start: "",
        stop: ComplianceSMSStopQueue,
      };
    } else if (isTimesheetSMSBlast) {
      return {
        create: "",
        start: "",
        stop: TimesheetSMSStopQueue,
      };
    } else if (isSetupQueues) {
      return {
        create: "",
        start: "",
        stop: QueuesStop,
      };
    } else {
      return {
        create: CreateBlast,
        start: StartBlast,
        stop: StopBlast,
      };
    }
  };

  const handleCreateBlast = async (id) => {
    const buttonKey = `create-blast-${id}`;
    try {
      const createThunk = isEmailBlast
        ? CreateBlastEmail
        : isPatientSMSBlast
        ? CreatePatientSMSCreateQueue
        : isComplianceSMSBlast
        ? ComplianceSMSCreateNewQueue
        : isTimesheetSMSBlast
        ? TimesheetSMSCreateNewQueue
        : CreateBlast;
      await dispatch(createThunk({ id, data: {}, buttonKey }));
      refreshData();
    } catch (error) {
      console.error("Error creating blast:", error);
    }
  };

  const handleStartBlast = async (id) => {
    const buttonKey = `start-blast-${id}`;
    try {
      const startThunk = isEmailBlast
        ? StartBlastEmail
        : isPatientSMSBlast
        ? CreatePatientSMSStartQueue
        : isComplianceSMSBlast
        ? ComplianceSMSStartQueue
        : isTimesheetSMSBlast
        ? TimesheetSMSStartQueue
        : StartBlast;
      await dispatch(startThunk({ id, data: {}, buttonKey }));
      refreshData();
    } catch (error) {
      console.error("Error starting blast:", error);
    }
  };

  const handleStopBlast = async (id) => {
    const buttonKey = `stop-blast-${id}`;
    const { stop } = getBlastThunks();
    await dispatch(stop({ id, data: {}, buttonKey })).unwrap();
    refreshData();
  };

  const copyBtnLoader = useSelector(
    (state) => (id) => state.apiStatus.loading[`copy-blast-${id}`]
  );
  const createBlastLoader = useSelector(
    (state) => (id) => state.apiStatus.loading[`create-blast-${id}`]
  );
  const startBlastLoader = useSelector(
    (state) => (id) => state.apiStatus.loading[`start-blast-${id}`]
  );
  const stopBlastLoader = useSelector(
    (state) => (id) => state.apiStatus.loading[`stop-blast-${id}`]
  );

  return (
    <>
      <div className="card mb-2 h-inherit">
        <div className="card-body p-2">
          <div className="table-responsive">
            <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
              <thead className="table-light">
                <tr className="bg-green">
                  <th width="5%">Blast ID</th>
                  <th width="9%">Category</th>
                  <th width="9%">Blast Name</th>
                  <th>Blast Message</th>
                  <th width="8%">Created Date </th>
                  <th width="8%">Created By</th>
                  <th width="5%">Total Sent</th>
                  <th width="5%">Total in Queue</th>
                  <th width="12%" className="text-center width-action-block">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr className="relative h-[200px]">
                    <Loader />
                  </tr>
                ) : hasData ? (
                  data?.data?.map((i, index) => (
                    <tr key={i.Id || index}>
                      <td>{String(i.BlastCode)}</td>
                      <td>{i.CategoryName}</td>
                      <td className="whitespace-pre-wrap">{i.BlastName}</td>
                      <td>
                        <div className="max-h-[100px] overflow-y-auto">
                          {i.MessageText}
                        </div>
                      </td>
                      <td className="text-center">
                        {DateFromISOString(i.CreatedAt)}{" "}
                        {TimeFromISOString(i.CreatedAt)}
                      </td>
                      <td>{i.CreatedBy}</td>
                      <td>{i.ContactSentCount ?? 0}</td>
                      <td>{i.ContactCount ?? 0}</td>
                      <td className="sm-btn text-end pe-2">
                        <div className="flex flex-wrap justify-end gap-1">
                          {i.HideQueueBtn
                            ? ""
                            : (() => {
                                const status = i.QueueStatus?.toLowerCase();
                                if (i.QueueStatus === null) {
                                  return (
                                    <button
                                      type="button"
                                      className="btn btn-sm bg-[#C71585] text-white"
                                      data-tooltip="Start Blast"
                                      onClick={() => handleCreateBlast(i.Id)}
                                      disabled={createBlastLoader(i.Id)}
                                    >
                                      {createBlastLoader(i.Id) ? (
                                        <span
                                          className="spinner-border spinner-border-sm"
                                          role="status"
                                        />
                                      ) : (
                                        <i className="ri-play-line text-[12px] p-0 m-0" />
                                      )}
                                    </button>
                                  );
                                } else if (
                                  status === "create" ||
                                  status === "stop"
                                ) {
                                  return (
                                    <button
                                      type="button"
                                      className="btn btn-sm bg-[#C71585] text-white"
                                      data-tooltip="Start Blast"
                                      onClick={() => handleStartBlast(i.Id)}
                                      disabled={startBlastLoader(i.Id)}
                                    >
                                      {startBlastLoader(i.Id) ? (
                                        <span
                                          className="spinner-border spinner-border-sm"
                                          role="status"
                                        />
                                      ) : (
                                        <i className="ri-play-line text-[12px] p-0 m-0" />
                                      )}
                                    </button>
                                  );
                                } else if (status === "start") {
                                  return (
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-primary-new btn-sm"
                                      data-tooltip="Stop Blast"
                                      onClick={() =>
                                        handleStopBlast(
                                          isSetupQueues ? i.blastId : i.Id
                                        )
                                      }
                                      disabled={stopBlastLoader(
                                        isSetupQueues ? i.blastId : i.Id
                                      )}
                                    >
                                      {stopBlastLoader(
                                        isSetupQueues ? i.blastId : i.Id
                                      ) ? (
                                        <span
                                          className="spinner-border spinner-border-sm"
                                          role="status"
                                        />
                                      ) : (
                                        <i className="ri-stop-circle-line text-[12px] p-0 m-0" />
                                      )}
                                    </button>
                                  );
                                }
                                return null;
                              })()}
                          {!isSetupQueues && (
                            <>
                              <button
                                type="button"
                                data-tooltip="View"
                                className={`btn btn-success btn-success-new btn-sm`}
                                onClick={() => {
                                  if (
                                    location.pathname.includes(
                                      "/caregiver-email-blast"
                                    )
                                  ) {
                                    navigate(
                                      `/admin/notification-system/caregiver-email-blast/view/${i.Id}`
                                    );
                                  } else if (
                                    location.pathname.includes(
                                      "/patient-sms-blast"
                                    )
                                  ) {
                                    navigate(
                                      `/admin/notification-system/patient-sms-blast/view/${i.Id}`
                                    );
                                  } else if (
                                    location.pathname.includes(
                                      "/timesheet-sms-blast"
                                    )
                                  ) {
                                    navigate(
                                      `/admin/notification-system/timesheet-sms-blast/view/${i.Id}`
                                    );
                                  } else if (
                                    location.pathname.includes(
                                      "/compliance-sms-blast"
                                    )
                                  ) {
                                    navigate(
                                      `/admin/notification-system/compliance-sms-blast/view/${i.Id}`
                                    );
                                  } else {
                                    navigate(
                                      `/admin/notification-system/caregiver-sms-blast/view/${i.Id}`
                                    );
                                  }
                                }}
                              >
                                <i className="ri-eye-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new btn-sm"
                                data-tooltip="Copy Blast"
                                data-bs-target="#caregiverSmsBlastCopy"
                                data-bs-toggle="model"
                                data-bs-title="Copy"
                                onClick={() => handleCopy(i.Id)}
                                disabled={copyBtnLoader(i.Id)}
                              >
                                {copyBtnLoader(i.Id) ? (
                                  <span
                                    className="spinner-border spinner-border-sm"
                                    role="status"
                                  />
                                ) : (
                                  <i className="ri-file-copy-line label-icon align-middle" />
                                )}
                              </button>
                            </>
                          )}
                          <button
                            type="button"
                            className="btn btn-danger btn-danger-new btn-sm"
                            data-bs-toggle="modal"
                            data-bs-target="#createFolderModal"
                            data-tooltip="Delete"
                            data-bs-title="Delete"
                            onClick={() => handleDelete(i.Id, i.BlastName)}
                          >
                            <i className="ri-delete-bin-6-line label-icon align-middle" />
                          </button>
                          <button
                            type="button"
                            className="btn btn-warning btn-warning-new btn-sm"
                            data-bs-toggle="modal"
                            data-bs-target="#caregiverSmsLog"
                            onClick={() => setSelectedLogId(i.Id)}
                            data-tooltip="Log"
                          >
                            <i className="ri-login-box-line label-icon align-middle" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <NoDataFound colSpan={9} />
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {deleteTemplateId && (
        <DeleteCaregiverBlast
          confirmDelete={confirmDelete}
          btnLoader={btnLoader}
          blastName={deleteTemplateId.name}
        />
      )}
      <CaregiverSmsBlastLog
        blastId={selectedLogId}
        setBlastId={setSelectedLogId}
      />
      <CopyConfirmation
        confirmCopy={confirmCopy}
        btnLoader={copyBtnLoader(copyBlastId)}
      />
    </>
  );
}
