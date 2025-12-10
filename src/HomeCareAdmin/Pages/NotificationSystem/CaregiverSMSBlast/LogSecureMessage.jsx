import React, { useEffect } from "react";
import { RiShieldCheckFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import { ViewSecureMessageById } from "../../../../Redux/Thunks/Admin/NotificationThunks";

export default function LogSecureMessage() {
  const { orgId, msgId } = useParams();

  const dispatch = useDispatch();
  const location = useLocation();

  const LogSecureMessage = useSelector(
    (state) => state?.notification?.View_Secure_Message_By_Id
  );

  useEffect(() => {
 
    dispatch(ViewSecureMessageById({ orgId, messageKey: msgId }));
  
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
        <p className="text-gray-600 mb-6">{LogSecureMessage.message}</p>
      </div>
    </div>
  );
}
