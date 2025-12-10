import React, { useEffect } from "react";
import { RiShieldCheckFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { ChatViewById } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useLocation, useParams } from "react-router-dom";
import Loader from "../../../../Utility/Loader/Loader";

export default function SecureMessage() {
  const { orgId, msgId } = useParams();
  const dispatch = useDispatch();
  const location = useLocation();
  const MsgByIdData = useSelector(
    (state) => state?.notification?.Chat_View_By_Id
  );
  const msgLoading = useSelector(
    (state) => state?.notification?.loading?.ChatViewById
  );

  useEffect(() => {
    if (orgId && msgId) {
      dispatch(ChatViewById({ orgId, messageKey: msgId }));
    }
  }, [dispatch, location.search]);

  return (
   
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <RiShieldCheckFill className="text-green-600 w-16 h-16" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Secure Message
          </h2>
          {msgLoading ? (
            <div className="flex justify-center items-center">
              <div className="w-6 h-6 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <p className="text-gray-600 mb-6">{MsgByIdData?.message}</p>
          )}
        </div>
      </div>
  
  );
}
