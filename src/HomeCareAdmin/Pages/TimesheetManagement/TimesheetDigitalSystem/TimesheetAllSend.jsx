import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { show } from "../../../../Redux/Slices/AlertSlice";
import { TimeSheetMgmtSendViaEmailSMS } from "../../../../Redux/Thunks/Admin/TimesheetThunks";

export default function TimesheetAllSend({
  handleSendAll,
  sendType,
  setSendType,
  filters,
  timesheetData,
}) {
  const dispatch = useDispatch();
  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.timesheet_via_email_sms
  );
  const dbCheck = useSelector((state) => state.auth?.db_check);
  const handleConfirmSend = async (type) => {
    const newParams = {};
    console.log(filters);
    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value && Array.isArray(value) && value.length > 0) {
        newParams[key] = value.join(","); // multi-select ko comma separated string bana ke bhejo
      } else if (value && !Array.isArray(value)) {
        if (key === "VisitStartDate" || key === "VisitEndDate") {
          newParams[key] = moment(value).format("MM/DD/YYYY");
        } else {
          newParams[key] = value;
        }
      }
    });

    if ("Page" in filters) newParams["Page"] = 1;

    console.log(newParams);
    let updateData = { ...newParams };

    if (type === "email") {
      updateData.SendAllEmail = true;
    } else if (type === "sms") {
      updateData.SendAllSMS = true;
    }
    console.log("updateData", updateData);
    await dispatch(
      TimeSheetMgmtSendViaEmailSMS({
        data: updateData,
        buttonKey: "timesheet_via_email_sms",
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("sendAllTimesheetModalClose").click();
        timesheetData(filters);
      });
  };
  return (
    <>
      <div
        className="modal fade"
        id="sendAllTimesheetModal"
        tabIndex="-1"
        aria-labelledby="sendAllTimesheetModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-3 shadow-lg">
            {/* Header */}
            <div
              className={`modal-header py-2 ${
                sendType === "email"
                  ? "bg-info text-white"
                  : "bg-success text-white"
              }`}
            >
              <h5 className="modal-title" id="sendAllTimesheetModalLabel">
                Confirm Send – {sendType === "email" ? "Email" : "SMS"}
              </h5>
              <button
                type="button"
                id="sendAllTimesheetModalClose"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            {/* Body */}
            {((sendType === "email" && dbCheck?.SMTPMessage) ||
              (sendType === "sms" && dbCheck?.SMSMessage)) && (
              <div
                className="alert rounded-0 mb-0 alert-info flex items-center gap-1"
                role="alert"
              >
                <i className="ri-information-line text-sm"></i>{" "}
                <span className="alert-text">
                  {sendType === "email"
                    ? dbCheck?.SMTPMessage
                    : dbCheck?.SMSMessage}
                </span>
              </div>
            )}
            <div className="modal-body text-center px-4 py-4">
              {/* Icon */}
              <div
                className={`d-inline-flex align-items-center justify-content-center w-[70px] h-[70px] rounded-circle mb-3 ${
                  sendType === "email"
                    ? "bg-info bg-opacity-10"
                    : "bg-success bg-opacity-10"
                }`}
              >
                <i
                  className={`${
                    sendType === "email"
                      ? "ri-mail-send-line text-info"
                      : "ri-message-2-line text-success"
                  } fs-1`}
                ></i>
              </div>

              {/* Heading */}
              <h5 className="fw-semibold mb-3">
                {sendType === "email"
                  ? `Send ${timesheetData?.total || 0} Timesheets via Email`
                  : `Send ${timesheetData?.total || 0} Timesheets via SMS`}
              </h5>

              {/* Confirmation line */}
              <h1 className="fw-semibold text-[20px] text-dark mt-3">
                Are you sure you want to continue?
              </h1>
            </div>

            {/* Footer */}

            <div className="modal-footer  m-0 bg-light">
              <div className="hstack gap-2 justify-content-end mt-3">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                  id="clear-modal-close"
                >
                  <i className="ri-close-line align-bottom" /> Close
                </button>
                <button
                  className="btn btn-primary btn-primary-new btn-padding"
                  {...(dbCheck?.SMSMessage || dbCheck?.SMTPMessage
                    ? {}
                    : { onClick: () => handleConfirmSend(sendType) })}
                  disabled={
                    dbCheck?.SMSMessage || dbCheck?.SMTPMessage || btnLoader
                  }
                >
                  {btnLoader ? (
                    <div className="flex items-center gap-2">
                      <div
                        className="spinner-border h-[15px] w-[15px] text-light"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                      {sendType === "email" ? <>Send Email</> : <>Send SMS</>}
                    </div>
                  ) : (
                    <>
                      {sendType === "email" ? (
                        <>
                          <i className="ri-mail-send-line "></i> Send Email
                        </>
                      ) : (
                        <>
                          <i className="ri-message-2-line "></i> Send SMS
                        </>
                      )}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
