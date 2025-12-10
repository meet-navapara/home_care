import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import {
  GetPendingPlacementList,
  AssignToCase,
} from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import PendingPlacementFilter from "./PendingPlacementFilter";
import Loader from "../../../Utility/Loader/Loader";
import NoDataFound from "../../../Utility/NoDataFound/NoDataFound";
import Pagination from "../../../Utility/Pagination/Pagination";
import { TimeFromISOString } from "../../../Utility/DateTimeFromISOString/TimeFromISOString";
import { DateFromISOString } from "../../../Utility/DateTimeFromISOString/DateFromISOString";
import ConfirmationModal from "../../../Utility/ConfirmationModal/ConfirmationModal";

export default function PendingPlacement() {
  const dispatch = useDispatch();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);

  const data = useSelector(
    (state) => state.ai_staffing_agent?.Get_Pending_Placement_List
  );
  const loading = useSelector(
    (state) => state.ai_staffing_agent?.loading?.GetPendingPlacementList
  );

  const assignButtonLoading = useSelector(
    (state) => state.apiStatus?.loading?.["assignButton"]
  );

  const [selectedItem, setSelectedItem] = useState(null);

  const fetchLogs = async (payload) => {
    await dispatch(GetPendingPlacementList(payload));
  };

  useEffect(() => {
    const filterObj = Object.fromEntries(queryParams.entries());
    fetchLogs(filterObj);
  }, []);

  const handlePageChange = (page) => {
    const params = new URLSearchParams(search);
    params.set("Page", page);
    window.history.replaceState({}, "", `?${params.toString()}`);
    const filterObj = Object.fromEntries(params.entries());
    fetchLogs(filterObj);
  };

  return (
    <>
      {loading ? (
        <div className="relative bg-white h-[50vh]">
          <Loader />
        </div>
      ) : (
        <>
          <div className="row justify-content-between">
            <div className="col-auto">
              <h3 className="text-[1.2671875rem] text-[#495057] font-[500] mb-0">
                Interested Caregivers
              </h3>
            </div>
          </div>
          <PendingPlacementFilter fetchLogs={fetchLogs} />
          <div className="row mt-3">
            <div className="col live-preview">
              <div className="card">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                      <thead className="table-light">
                        <tr>
                          <th>Patients Name</th>
                          <th>Admission ID</th>
                          <th>Shift Requested</th>
                          <th>Caregiver Name</th>
                          <th>Caregiver Code</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        {data?.data?.length > 0 ? (
                          data?.data?.map((item, index) => (
                            <tr key={index}>
                              <td>
                                {item?.PatientFirstName +
                                  " " +
                                  item?.PatientLastName}
                              </td>
                              <td>{item?.AdmissionID}</td>
                              <td>
                                {DateFromISOString(item?.VisitDate) +
                                  " " +
                                  TimeFromISOString(item?.ScheduledStartTime) +
                                  " - " +
                                  TimeFromISOString(item?.ScheduledEndTime)}
                              </td>
                              <td>
                                {item?.CaregiverFirstName +
                                  " " +
                                  item?.CaregiverLastName}
                              </td>
                              <td>{item?.CaregiverCode}</td>
                              <td>
                                {item?.Status === 1 && (
                                  <span className="badge rounded-pill bg-success px-3 py-1">
                                    Assigned
                                  </span>
                                )}
                                {item?.Status === 0 && (
                                  <span className="badge rounded-pill bg-warning text-dark px-3 py-1">
                                    Pending
                                  </span>
                                )}
                                {item?.Status === 2 && (
                                  <span className="badge rounded-pill bg-danger px-3 py-1">
                                    Assigned to someone else
                                  </span>
                                )}
                              </td>
                              <td>
                                <button
                                  type="button"
                                  data-tooltip="Assign to Case"
                                  className="btn btn-sm btn-primary px-2 align-items-center mx-1 d-inline-flex gap-1"
                                  data-bs-toggle="modal"
                                  data-bs-target="#assignToCaseModal"
                                  onClick={() => setSelectedItem(item)}
                                >
                                  <i className="ri-folder-add-line"></i>
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <NoDataFound colSpan={7} />
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Pagination
            handlePageChange={handlePageChange}
            totalResults={data?.total}
            listingData={data?.data}
            totalPages={data?.totalPages}
            currentPage={data?.currentPage}
          />
          <ConfirmationModal
            id={selectedItem?.CaregiverId}
            entityId={{
              CaregiverId: selectedItem?.CaregiverId,
              VisitId: selectedItem?.VisitId,
            }}
            entityName={`${selectedItem?.CaregiverFirstName} ${selectedItem?.CaregiverLastName}`}
            modalId="assignToCaseModal"
            title="Assign to Case"
            message={`Do you want to assign ${selectedItem?.CaregiverFirstName} ${selectedItem?.CaregiverLastName} to this case?`}
            action={AssignToCase}
            payloadKey="data"
            buttonKey="assignButton" 
            confirmButtonText="Yes"
            cancelButtonText="No"
            confirmButtonClass="btn btn-primary btn-primary-new btn-padding"
            cancelButtonClass="btn btn-danger btn-danger-new btn-padding"
          />
        </>
      )}
    </>
  );
}
