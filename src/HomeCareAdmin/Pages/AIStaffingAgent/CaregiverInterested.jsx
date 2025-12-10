import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import CaregiverInterestedFilter from "./CaregiverInterestedFilter";
import Pagination from "../../../Utility/Pagination/Pagination";
import NoDataFound from "../../../Utility/NoDataFound/NoDataFound";
import { GetInterestedCaregiverList } from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import Loader from "../../../Utility/Loader/Loader";
import { DateTimeFromISOString } from "../../../Utility/DateTimeFromISOString/DateTimeFromISOString";

export default function CaregiverInterested() {
  const dispatch = useDispatch();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const [selectedBlastId, setSelectedBlastId] = useState(null);
  const [deleteBlastId, setDeleteBlastId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const data = useSelector(
    (state) => state.ai_staffing_agent?.Get_Interested_Caregiver_List
  );
  const loading = useSelector(
    (state) => state.ai_staffing_agent?.loading?.GetInterestedCaregiverList
  );
  const getLogsById = useSelector(
    (state) => state.ai_staffing_agent?.get_logs_by_id
  );
  const getLogsByIdLoading = useSelector(
    (state) => state.ai_staffing_agent?.loading?.GetLogsById
  );
  const deleteButtonLoading = useSelector(
    (state) => state.apiStatus?.loading?.["deleteButton"]
  );

  const fetchLogs = async (data) => {
    await dispatch(GetInterestedCaregiverList(data));
  };

  useEffect(() => {
    const filterObj = Object.fromEntries(queryParams.entries());
    fetchLogs(filterObj);
  }, []);

  // const getByIdLogs = async (data) => {
  //   const payload = {
  //     BlastId: data?.BlastId,
  //     Page: data?.page || 1,
  //   };
  //   const id = data?.BlastId;
  //   setSelectedBlastId(id);
  //   await dispatch(GetLogsById(payload));
  // };

  const handlePageChange = (page) => {
    const params = new URLSearchParams(search);
    params.set("Page", page);
    window.history.replaceState({}, "", `?${params.toString()}`);
    const filterObj = Object.fromEntries(params.entries());
    fetchLogs(filterObj);
  };

  // const handleModalPageChange = async (page) => {
  //   if (!selectedBlastId) return;
  //   await dispatch(
  //     GetLogsById({
  //       BlastId: selectedBlastId,
  //       Page: page,
  //     })
  //   );
  // };

  // const handleDeleteButtonClick = (id) => {
  //   setDeleteBlastId(id);
  // };

  const handleOpenModal = (id) => {
    getByIdLogs({ BlastId: id });
    setIsModalOpen(true);
  };

  // const handleCloseModal = () => {
  //   setIsModalOpen(false);
  // };

  // const handleConfirmDelete = async () => {
  //   if (!deleteBlastId) return;
  //   try {
  //     setDeleteLoading(true);
  //     console.log("Deleting Log Id:", deleteBlastId);
  //     await dispatch(
  //       deleteLogs({
  //         id: deleteBlastId,
  //         buttonKey: "deleteButton",
  //       })
  //     ).unwrap();
  //     document.getElementById("delete-chat-template-modal-close")?.click();
  //     setDeleteBlastId(null);
  //     const filterObj = Object.fromEntries(queryParams.entries());
  //     fetchLogs(filterObj);
  //   } catch (error) {
  //     console.error("Delete failed:", error);
  //   } finally {
  //     setDeleteLoading(false);
  //   }
  // };

  // const handleCancelDelete = () => {
  //   setDeleteBlastId(null);
  //   document.getElementById("delete-chat-template-modal-close")?.click();
  // };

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
          <CaregiverInterestedFilter fetchLogs={fetchLogs} />
          <div className="row mt-3">
            <div className="col live-preview">
              <div className="card">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                      <thead className="table-light">
                        <tr>
                          <th>Caregiver Code</th>
                          <th>Caregiver Name</th>
                          <th>Notification Text Number</th>
                          <th>Blast Message</th>
                          <th>Interested Date</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        {data?.data?.length > 0 ? (
                          data?.data?.map((item, index) => (
                            <tr key={index}>
                              <td className="">{item?.CaregiverCode}</td>
                              <td className="w-[50%] text-wrap text-break">
                                {item?.CaregiverFirstName +
                                  " " +
                                  item?.CaregiverLastName}
                              </td>
                              <td className="">{item?.Mobile}</td>
                              <td className="">{item?.Message}</td>
                              <td className="">{DateTimeFromISOString(item?.InterestedAt)}</td>
                              {/* <td className="">
                                <button
                                  className={`btn btn-sm ${
                                    item["Type"] == "text"
                                      ? "btn-success"
                                      : "btn-danger border-[#0a91d5] hover:border-[#0a91d5] !bg-[#0a91d5]"
                                  } px-3 rounded-pill`}
                                >
                                  {item["Type"]}
                                </button>
                              </td>
                              <td className="text-info fw-semibold cursor-pointer">
                                <button
                                  type="button"
                                  onClick={() => handleOpenModal(item?.BlastId)}
                                >
                                  {item["NumberOfCaregivers"]}
                                </button>
                              </td> */}
                            </tr>
                          ))
                        ) : (
                          <NoDataFound colSpan={5} />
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
          {/* <LogDetails
            isModalOpen={isModalOpen}
            handleCloseModal={handleCloseModal}
            getLogsById={getLogsById}
            getLogsByIdLoading={getLogsByIdLoading}
            handleModalPageChange={handleModalPageChange}
          /> */}
        </>
      )}
    </>
  );
}
