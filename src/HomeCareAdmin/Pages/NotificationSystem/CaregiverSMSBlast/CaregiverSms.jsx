import React, { useCallback, useEffect } from "react";
import Filter from "./Filter";
import Listing from "./Listing";
import { Link, useLocation, useNavigate } from "react-router-dom";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import { useDispatch, useSelector } from "react-redux";
import {
  ComplianceSMSList,
  EmailBlastListing,
  GetQueues,
  PatientSmsBlast,
  SmsBlastListing,
  TimesheetSMSList,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import Pagination from "../../../../Utility/Pagination/Pagination";

const CaregiverSms = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const isEmailBlast = location.pathname.includes("/caregiver-email-blast");
  const isPatientSMSBlast = location.pathname.includes("/patient-sms-blast");
  const isComplianceSMSBlast = location.pathname.includes(
    "/compliance-sms-blast"
  );
  const isTimesheetSMSBlast = location.pathname.includes(
    "/timesheet-sms-blast"
  );

  const isSetupQueues = location.pathname.includes("/queues");
  const getListingData = () => {
    if (isEmailBlast) {
      return useSelector((state) => state?.notification?.Email_Blast_Listing);
    } else if (isPatientSMSBlast) {
      return useSelector((state) => state?.notification?.Patient_Sms_Blast);
    } else if (isComplianceSMSBlast || isTimesheetSMSBlast || isSetupQueues) {
      return useSelector((state) => state?.notification?.Blast_Listing);
    } else {
      return useSelector((state) => state?.notification?.Sms_Blast_Listing);
    }
  };

  const blastData = getListingData();
  const loading = useSelector((state) => state?.notification?.loading);

  const getLoadingState = () => {
    if (isEmailBlast) {
      return loading?.EmailBlastListing;
    } else if (isPatientSMSBlast) {
      return loading?.PatientSmsBlast;
    } else if (isComplianceSMSBlast || isTimesheetSMSBlast || isSetupQueues) {
      return loading?.BlastListing;
    } else {
      return loading?.SmsBlastListing;
    }
  };
  const isLoading = getLoadingState();

  const fetchBlastData = (data) => {
    const searchParams = new URLSearchParams(location.search);
    const params = {};
    for (let [key, value] of searchParams.entries()) {
      params[key] = value;
    }
    if (isEmailBlast) {
      dispatch(EmailBlastListing(data || params));
    } else if (isPatientSMSBlast) {
      dispatch(PatientSmsBlast(data || params));
    } else if (isComplianceSMSBlast) {
      dispatch(ComplianceSMSList(data || params));
    } else if (isTimesheetSMSBlast) {
      dispatch(TimesheetSMSList(data || params));
    } else if (isSetupQueues) {
      dispatch(GetQueues(data || params));
    } else {
      dispatch(SmsBlastListing(data || params));
    }
  };

  useEffect(() => {
    fetchBlastData();
  }, []);

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((value, key) => {
      paramsObject[key] = value;
    });
  };

  const getTitle = () => {
    if (location.pathname.includes("/caregiver-email-blast")) {
      return "Caregiver Email Blast | Notification System";
    } else {
      return "Caregiver SMS Blast | Notification System";
    }
  };

  return (
    <>
      <UseTitle formattedTitle={getTitle()} />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid mb-4">
            <div className="card mb-3 mt-3">
              <Filter fetchSmsBlastData={fetchBlastData} />
            </div>
            {!isSetupQueues && (
              <div className="d-block justify-content-between align-items-center mb-1">
                <div className="mt-sm-0 mt-3 align-items-center text-right">
                  <button
                    className="btn btn-success btn-success-new ft-13 text-white btn-padding"
                    onClick={() => {
                      if (
                        location.pathname.includes("/caregiver-email-blast")
                      ) {
                        navigate(
                          `/admin/notification-system/caregiver-email-blast/add`
                        );
                      } else if (
                        location.pathname.includes("/patient-sms-blast")
                      ) {
                        navigate(
                          `/admin/notification-system/patient-sms-blast/add`
                        );
                      } else if (
                        location.pathname.includes("/compliance-sms-blast")
                      ) {
                        navigate(
                          `/admin/notification-system/compliance-sms-blast/add`
                        );
                      } else if (
                        location.pathname.includes("/timesheet-sms-blast")
                      ) {
                        navigate(
                          `/admin/notification-system/timesheet-sms-blast/add`
                        );
                      } else {
                        navigate(
                          `/admin/notification-system/caregiver-sms-blast/add`
                        );
                      }
                    }}
                  >
                    <i className="ri-add-line label-icon align-middle" /> Add
                    Blast
                  </button>
                </div>
              </div>
            )}
            <div className="row">
              <div className="col-xl-12 mt-[10px]">
                <Listing
                  data={blastData}
                  loading={isLoading}
                  refreshData={fetchBlastData}
                  isEmailBlast={isEmailBlast}
                  isPatientSMSBlast={isPatientSMSBlast}
                  isComplianceSMSBlast={isComplianceSMSBlast}
                  isTimesheetSMSBlast={isTimesheetSMSBlast}
                  isSetupQueues={isSetupQueues}
                />
                <Pagination
                  handlePageChange={handlePageChange}
                  listingData={blastData?.data}
                  totalResults={blastData?.total}
                  totalPages={blastData?.totalPages}
                  currentPage={blastData?.currentPage}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaregiverSms;
