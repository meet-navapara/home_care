import React, { useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  CaregiverEmailBlastViewById,
  CaregiverSmsBlastViewById,
  ComplianceSMSView,
  TimesheetSMSView,
  ViewPatientSMS,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../../Utility/Loader/Loader";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import { languageMap } from "../../../../Utility/LanguageMap/LanguageMap";

const CaregiverSmsView = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const isEmailBlast = location.pathname.includes("/caregiver-email-blast");
  const getBlastConfig = (pathname) => {
    if (pathname.includes("/caregiver-email-blast")) {
      return {
        thunk: CaregiverEmailBlastViewById,
        dataSelector: (state) =>
          state?.notification?.Caregiver_Email_Blast_View_ById,
        loadingSelector: (state) =>
          state?.notification?.loading?.CaregiverEmailBlastViewById,
        backRoute: "/admin/notification-system/caregiver-email-blast",
        title: "Caregiver Email Blast",
      };
    } else if (pathname.includes("/patient-sms-blast")) {
      return {
        thunk: ViewPatientSMS,
        dataSelector: (state) =>
          state?.notification?.Caregiver_Sms_Blast_ViewById,
        loadingSelector: (state) =>
          state?.notification?.loading?.CaregiverSmsBlastViewById,
        backRoute: "/admin/notification-system/patient-sms-blast",
        title: "Patient SMS Blast",
      };
    } else if (pathname.includes("/compliance-sms-blast")) {
      return {
        thunk: ComplianceSMSView,
        dataSelector: (state) => state?.notification?.SMS_Blast_View,
        loadingSelector: (state) => state?.notification?.loading?.SMSBlastView,
        backRoute: "/admin/notification-system/compliance-sms-blast",
        title: "Compliance SMS Blast",
      };
    } else if (pathname.includes("/timesheet-sms-blast")) {
      return {
        thunk: TimesheetSMSView,
        dataSelector: (state) => state?.notification?.SMS_Blast_View,
        loadingSelector: (state) => state?.notification?.loading?.SMSBlastView,
        backRoute: "/admin/notification-system/timesheet-sms-blast",
        title: "Timesheet SMS Blast",
      };
    } else {
      return {
        thunk: CaregiverSmsBlastViewById,
        dataSelector: (state) =>
          state?.notification?.Caregiver_Sms_Blast_ViewById,
        loadingSelector: (state) =>
          state?.notification?.loading?.CaregiverSmsBlastViewById,
        backRoute: "/admin/notification-system/caregiver-sms-blast",
        title: "Caregiver SMS Blast",
      };
    }
  };

  const { thunk, dataSelector, loadingSelector, backRoute, title } =
    getBlastConfig(location.pathname);

  const blastDetails = useSelector(dataSelector);
  const LoadingBlast = useSelector(loadingSelector);

  useEffect(() => {
    if (id) {
      dispatch(thunk(id));
    }
  }, [dispatch, id, thunk]);

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="mt-3 d-block justify-content-between align-items-center mb-1">
            <div className=" mt-sm-0 mt-3 text-end">
              <button
                className="btn btn-danger btn-danger-new ft-13 text-white btn-padding"
                onClick={() => navigate(backRoute)}
              >
                Back to {title}
              </button>
            </div>
          </div>
          {LoadingBlast ? (
            <Loader />
          ) : (
            <div className="row mt-3">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-3">
                    <h4 className="ft-w600 heading-api-title text-dark font-20">
                      General Information
                    </h4>
                    <label className="form-label mb-0 text-dark fs-16">
                      Blast Name
                    </label>
                    <p className="p-2">
                      {blastDetails?.data?.BlastName || "NA"}
                    </p>
                    <hr className="my-0" />
                    <div className="mt-2">
                      <label className="form-label mb-0 text-dark fs-16">
                        Blast Message
                      </label>
                      <div className=" max-h-[150px] overflow-y-auto p-2 rounded">
                        <p className="mb-0">
                          {blastDetails?.data?.MessageText || "NA"}
                        </p>
                      </div>
                      <div></div>
                    </div>
                    <hr className="my-0" />
                    <div className="mt-2">
                      <label className="form-label mb-0 text-dark fs-16">
                        Category
                      </label>
                      <div className=" max-h-[150px] overflow-y-auto p-2 rounded">
                        <p className="mb-0">
                          {blastDetails?.data?.CategoryName || "NA"}
                        </p>
                      </div>
                      <div></div>
                    </div>
                    <hr className="my-0" />
                    <div className="row mt-2">
                      <div className="col-3">
                        <label className="form-label mb-0 text-dark fs-16">
                          Secure Message
                        </label>
                        <p className="p-2">
                          {blastDetails?.data?.SecureMessageText ? "Yes" : "No"}
                        </p>
                      </div>
                    </div>
                    <hr className="my-0" />
                    <div className="row mt-2">
                      <div className="col-3">
                        <label className="form-label mb-0 text-dark fs-16">
                          Message Type
                        </label>
                        <p className="p-2">
                          {blastDetails?.data?.IsUnicode
                            ? "Unicode"
                            : "Regular"}
                        </p>
                      </div>
                    </div>
                    <hr className="my-0" />
                    <div className="row mt-2">
                      <div className="col-3">
                        <label className="form-label mb-0 text-dark fs-16">
                          Caregiver Language
                        </label>
                        <p className="p-2">
                          {blastDetails?.data?.sendCaregiverLanguage
                            ? "Yes"
                            : "No"}
                        </p>
                      </div>
                    </div>
                    <hr className="my-0" />
                    <div className="row mt-2">
                      <div className="col-3">
                        <label className="form-label mb-0 text-dark fs-16">
                          Translated Language
                        </label>
                        <p className="p-2">
                          {blastDetails?.data?.Language || "--"}
                        </p>
                      </div>
                    </div>
                    <h4 className="mt-2 ft-w600 heading-api-title text-dark font-20">
                      Recipient Selection
                    </h4>
                    <label className="fs-16 mb-0" htmlFor>
                      Numbers
                    </label>
                    {blastDetails?.data?.Contacts?.length > 0 ? (
                      <div className="form-control min-h-[100px] max-h-[150px] overflow-y-auto p-2 border border-gray-300 rounded flex flex-wrap gap-2 bg-gray-100">
                        {blastDetails.data.Contacts.map((c, index) => (
                          <div
                            key={index}
                            className="flex items-center h-[30px] bg-blue-600 text-white text-[13px] rounded pl-3 pr-3"
                          >
                            <span className="leading-none truncate max-w-[150px]">
                              {isEmailBlast ? c : formatPhoneNumber(c)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p>No contacts available</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaregiverSmsView;
