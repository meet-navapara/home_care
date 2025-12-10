import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  GetIntrestLink,
  CaregiversIntrestLink,
} from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { useParams } from "react-router-dom";

const BUTTON_KEY = "InterestLink";

const CaregiverConfirmation = ({
  lang = "en",
  message,
  status,
  token,
  onSubmitStatus,
}) => {
  const dispatch = useDispatch();
  const { orgId, interestedKey } = useParams();
  const [localStatus, setLocalStatus] = useState(status);

  const MsgData = useSelector(
    (state) => state?.ai_staffing_agent?.Get_Intrest_Link
  );
  const getLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.GetIntrestLink
  );
  const postLoading = useSelector(
    (state) => state.apiStatus.loading?.[BUTTON_KEY]
  );

  useEffect(() => {
    if (orgId && interestedKey) {
      dispatch(GetIntrestLink({ orgId, messageKey: interestedKey }));
    }
  }, [orgId, interestedKey]);

  useEffect(() => {
    if (MsgData?.success) {
      setLocalStatus(
        MsgData.data.IsInterested == true
          ? "1"
          : MsgData.data.IsInterested == false
          ? "0"
          : MsgData.data.IsInterested
      );
    }
  }, [MsgData]);

  const handleInterested = async () => {
    const params = { orgId, messageKey: interestedKey };
    await dispatch(
      CaregiversIntrestLink({
        params,
        data: { IsInterested: 1 },
        buttonKey: BUTTON_KEY,
      })
    );
    setLocalStatus("1");
  };

  const showLogo =
    MsgData?.success && (localStatus == "1" || localStatus == "0");

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-md max-w-md w-full text-center">
        {getLoading ? (
          <div className="flex justify-center items-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-300 border-t-blue-900"></div>
          </div>
        ) : localStatus == "1" ? (
          <>
            {showLogo && (
              <img
                src={MsgData?.data?.Logo}
                alt="Company Logo"
                className="mx-auto mb-5 max-h-[70px]"
              />
            )}
            <div className="alert alert-success bg-green-100 text-green-800 rounded p-4">
              Thank you for your submission.
            </div>
          </>
        ) : localStatus == "0" ? (
          <>
            {showLogo && (
              <img
                src={MsgData?.data?.Logo}
                alt="Company Logo"
                className="mx-auto mb-5 max-h-[70px]"
              />
            )}
            <h4 className="mb-4 font-semibold text-xl">
              Confirm Your Interest
            </h4>
            <p className="text-gray-500 mb-4">
              Please let us know if you are interested in this request.
            </p>
            <div>
              <button
                onClick={handleInterested}
                disabled={postLoading}
                className={`bg-blue-900 hover:bg-blue-950 text-white text-sm py-2 px-6 rounded-lg min-w-[120px] mx-2 ${
                  postLoading ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {postLoading ? "Submitting..." : "Interested"}
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};

export default CaregiverConfirmation;
