import React, { useState } from "react";
import Loader from "../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useDispatch } from "react-redux";
import { GetPlacementById } from "../../../../Redux/Thunks/Admin/AIStaffingAgentThunk";

export default function LogDetails({
  isModalOpen,
  handleCloseModal,
  getLogsById,
  getLogsByIdLoading,
  handleModalPageChange,
}) {
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);
  const dispatch = useDispatch();

  const handleOpenViewModal = async (item) => {
    setSelectedLog(item);
    setIsViewModalOpen(true);
    await dispatch(GetPlacementById(item));
  };

  const handleCloseViewModal = () => {
    setIsViewModalOpen(false);
    setSelectedLog(null);
  };

  return (
    isModalOpen && (
      <>
        {/* Main Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[1055]"
          onClick={handleCloseModal}
        />

        {/* Main Modal */}
        <div className="fixed inset-0 flex items-center justify-center z-[1056]">
          <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-5xl max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="p-3 bg-success-new flex justify-between items-center">
              <h5 className="m-0 text-white">Log Details</h5>
              <button onClick={handleCloseModal} className="text-white text-xl">
                ×
              </button>
            </div>

            {/* Body */}
            <div className="p-3 overflow-auto" style={{ maxHeight: "70vh" }}>
              <div className="table-container table-responsive">
                <table className="table table-bordered align-middle mb-0">
                  <thead className="sticky-header">
                    <tr>
                      <th>Name</th>
                      <th>Caregiver Code</th>
                      <th>Message</th>
                      <th>Response</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {getLogsByIdLoading ? (
                      <tr className="relative h-[30vh]">
                        <Loader />
                      </tr>
                    ) : getLogsById?.data?.length > 0 ? (
                      getLogsById?.data?.map((item, index) => (
                        <tr key={index}>
                          <td>{item.FullName}</td>
                          <td>{item.CaregiverCode}</td>
                          <td>{item.Message}</td>
                          <td>{item.StatusName}</td>
                          <td className="text-center">
                            {item?.FillType == 1 && (
                              <button
                                type="button"
                                className="btn btn-success btn-sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenViewModal(item);
                                }}
                                data-tooltip ={"HHA Push"}
                            
                              >
                                <i className="ri-share-forward-fill"></i>
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <NoDataFound colSpan={5} />
                    )}
                  </tbody>
                </table>
              </div>

              <Pagination
                handlePageChange={handleModalPageChange}
                totalResults={getLogsById?.total}
                listingData={getLogsById?.data}
                totalPages={getLogsById?.totalPages}
                currentPage={getLogsById?.currentPage}
              />
            </div>
          </div>
        </div>


      </>
    )
  );
}
