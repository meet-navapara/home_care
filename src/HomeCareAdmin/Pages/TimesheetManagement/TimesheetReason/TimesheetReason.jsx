/* eslint-disable no-unused-vars */
/* eslint-disable unused-imports/no-unused-vars */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getTimeSheetMgmtReasonById,
  TimeSheetMgmtReason,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import TimesheetReasonDataListing from "./TimesheetReasonDataListing";
import TimesheetReasonAdd from "./TimesheetReasonAdd";
import Loader from "../../../../Utility/Loader/Loader";
import TimesheetReasonDelete from "./TimesheetReasonDelete";
import EditTimesheetReason from "./EditTimesheetReason";
import { useSearchParams } from "react-router-dom";
import Pagination from "../../../../Utility/Pagination/Pagination";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import bootstrapBundleMin from "bootstrap/dist/js/bootstrap.bundle.min";

export default function TimesheetReason() {
  const dispatch = useDispatch();

  const reasonData = useSelector((state) => state?.timesheet?.reasonData);
  const loading = useSelector(
    (state) => state?.timesheet?.loading?.TimeSheetMgmtReason
  );

  let selectedReasonData = useSelector(
    (state) => state?.timesheet?.selectedData
  );

  const [ setSearchParams] = useSearchParams(); // Hook to manage URL params

  const [listingFilter, setListingFilter] = useState({
    Page: 1,
  });

  const reasonDataFunc = () => {
    dispatch(TimeSheetMgmtReason());
  };

  useEffect(() => {
    reasonDataFunc();
  }, []);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > reasonData?.totalPages) return; // Prevent invalid pages

    setListingFilter((prevFilter) => {
      const updatedFilters = { ...prevFilter, Page: newPage };

      setSearchParams(updatedFilters); // Update URL with new page number
      return updatedFilters;
    });

    reasonDataFunc(); // Fetch results for the new page
  };

  // Edit Phone Carrier

  const [updateReason, setUpdateReason] = useState({
    ReasonName: "",
  });
  const [reasonId, setReasonId] = useState("");

  const getReasonId = async (id) => {
    dispatch(getTimeSheetMgmtReasonById(id));
  };

  // Update State When Redux State Changes
  useEffect(() => {
    if (selectedReasonData) {
      setReasonId(selectedReasonData?.Id);
      const { Id, ...updatedData } = selectedReasonData;
      setUpdateReason(updatedData);
    }
  }, [selectedReasonData]);

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdateReason((prevFilter) => ({
      ...prevFilter,
      [name]: value, // Dynamically update the state for the corresponding field
    }));
  };

  const [modalId, setModalId] = useState("");
  const [modalData, setModalData] = useState({});
  const OpenModal = (modelID, data) => {
    setModalId(modelID);
    setModalData(data);
  };

  // Bootstrap modal ko manually trigger karein jab modalId update ho jaye
  useEffect(() => {
    if (modalId) {
      const modalElement = document.getElementById(
        `timesheet-reason-delete-${modalId}`
      );
      if (modalElement) {
         
        const modalInstance = new bootstrapBundleMin.Modal(modalElement);
        modalInstance.show();
      }
    }
  }, [modalId]);

  return (
    <>
    <UseTitle formattedTitle="Reason | Timesheet Management" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-20">
              <div className="row">
                <div className="col-12">
                  <div className="card mb-3">
                    <div className="card-body  card-body-user-add px-3 pt-2 pb-3">
                      <h4 className="mt-2 ft-w600 heading-api-title text-[20px] font=semibold text-dark">
                        Add Reason
                      </h4>
                      <TimesheetReasonAdd reasonDataFunc={reasonDataFunc} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-12">
                  <div className="card mb-3">
                    <div className="card-body mt-10">
                      <div className="table-responsive">
                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                          <thead className="table-light">
                            <tr className="bg-green">
                              <th width="4%" className="p-2">
                                ID
                              </th>
                              <th className="p-2">Reason</th>
                              <th className="w-130 text-center">Action</th>
                            </tr>
                          </thead>
                          <tbody
                            className={`relative ${loading ? "h-[300px]" : ""}`}
                          >
                            {loading ? (
                              <Loader />
                            ) : (
                              <TimesheetReasonDataListing
                                reasonData={reasonData?.data}
                                OpenModal={OpenModal}
                                getReasonId={getReasonId}
                              />
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <Pagination
                    handlePageChange={handlePageChange}
                    listingData={reasonData?.data}
                    listingFilter={listingFilter}
                    totalResults={reasonData?.total}
                    totalPages={reasonData?.totalPages}
                    currentPage={reasonData?.currentPage}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* End Page-content */}
          <EditTimesheetReason
            updateReason={updateReason}
            handleUpdateChange={handleUpdateChange}
            reasonId={reasonId}
            reasonDataFunc={reasonDataFunc}
          />
          <TimesheetReasonDelete
            id={modalId}
            data={modalData}
            reasonDataFunc={reasonDataFunc}
          />
        </div>
        {/* end main content*/}
      </div>
    </>
  );
}
