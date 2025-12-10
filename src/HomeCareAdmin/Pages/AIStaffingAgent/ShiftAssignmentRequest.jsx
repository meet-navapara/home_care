import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  GetScheduleShift,
  CaregiverScheduleShift,
} from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { useParams } from "react-router-dom";

const BUTTON_KEY = "ScheduleInterest";

const ShiftAssignmentRequest = () => {
  const dispatch = useDispatch();
  const { orgId, scheduleShiftKey } = useParams();
  const getScheduleShift = ({ orgId, messageKey }) => {
    dispatch(GetScheduleShift({ orgId, messageKey }));
  };
  useEffect(() => {
    if (orgId && scheduleShiftKey) {
      getScheduleShift({ orgId, messageKey: scheduleShiftKey });
    }
  }, [orgId, scheduleShiftKey]);

  const MsgData = useSelector(
    (state) => state.ai_staffing_agent.Get_Schedule_Shift
  );
  const msgLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.GetScheduleShift
  );
  const IntrestBtnLoading = useSelector(
    (state) => state.apiStatus.loading?.[BUTTON_KEY]
  );

  const patient = MsgData?.data?.patient;
  const shifts = MsgData?.data?.shifts || [];

  const handleInterested = async () => {
    const params = { orgId, messageKey: scheduleShiftKey };
    await dispatch(
      CaregiverScheduleShift({
        params,
        data: { IsInterested: 1 },
        buttonKey: BUTTON_KEY,
      })
    ).unwrap();
    getScheduleShift({ orgId, messageKey: scheduleShiftKey });
  };

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      {msgLoading ? (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-300 border-t-blue-900"></div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
          <img
            src={MsgData?.Logo}
            alt="Company Logo"
            className="block mx-auto mb-5 max-h-[70px]"
          />
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Shift Assignment Request for{" "}
            <span className="bold text-blue-600">
              {patient?.firstName} {patient?.lastName}
            </span>
          </h2>
          <p className="text-center font-semibold">
            <span>Address: </span>
            {patient?.address}
          </p>
          {shifts.length > 0 && (
            <>
              <table className="table-auto w-full border-collapse border border-gray-300 mt-6">
                <thead>
                  <tr className="bg-gray-200 font-semibold">
                    <th className="border border-gray-300 px-4 py-2">
                      Visit Date
                    </th>
                    <th className="border border-gray-300 px-4 py-2">
                      Start Time
                    </th>
                    <th className="border border-gray-300 px-4 py-2">
                      End Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {shifts.map((shift, index) => {
                    const visitDate = new Date(
                      shift.visitDate
                    ).toLocaleDateString("en-US");
                    const startTime = new Date(
                      shift.scheduledStartTime
                    ).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    });
                    const endTime = new Date(
                      shift.scheduledEndTime
                    ).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    });
                    return (
                      <tr
                        key={index}
                        className="text-center border border-gray-300 hover:bg-gray-50"
                      >
                        <td className="border border-gray-300 px-4 py-2">
                          {visitDate}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {startTime}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {endTime}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {console.log(MsgData)}
              <div className="text-center mt-5 space-x-4">
                {!MsgData?.data?.IsInterested ? (
                  <button
                    disabled={IntrestBtnLoading}
                    onClick={handleInterested}
                    className={`relative inline-flex items-center justify-center bg-blue-800 text-white text-sm py-2 px-5 rounded-lg min-w-[140px] hover:bg-blue-900 transition ${
                      IntrestBtnLoading ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    {IntrestBtnLoading && (
                      <span className="inline-block w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    )}
                    Interested
                  </button>
                ) : (
                  <div className="alert alert-success bg-green-100 text-green-800 px-4 py-3 rounded text-center">
                    You have successfully marked this shift as Interested.
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ShiftAssignmentRequest;
