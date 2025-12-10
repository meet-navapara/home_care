import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetSecureMessage } from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { useParams } from "react-router-dom";
import Loader from "../../../Utility/Loader/Loader";

export default function AiStaffingSecureMessage() {
  const dispatch = useDispatch();
  const { orgId, secureKey } = useParams();

  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    if (orgId && secureKey) {
      dispatch(GetSecureMessage({ orgId, messageKey: secureKey }));
    }
  }, [orgId, secureKey]);

  const MsgData = useSelector(
    (state) => state?.ai_staffing_agent?.Get_Secure_Message
  );
  const msgLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.GetSecureMessage
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {msgLoading ? (
        <Loader />
      ) : (
        <div className="bg-white  p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
          <>
            <div className="flex justify-center mb-4">
              <img
                src={MsgData?.data?.Logo}
                alt="Company Logo"
                className="max-h-[70px]"
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Secure Message
            </h2>

            {!MsgData?.data?.IsSecureOpened ? (
              <button
                className="btn btn-success mb-2 btn-padding"
                onClick={() => setShowMessage(!showMessage)}
              >
                View Message
              </button>
            ) : (
              <p className="text-gray-600 mb-6">
                {MsgData?.data?.SecureMessage}
              </p>
            )}
            {showMessage && (
              <p className="text-gray-600 mb-6">
                {MsgData?.data?.SecureMessage}
              </p>
            )}
          </>
        </div>
      )}
    </div>
  );
}
