import React, { useEffect } from "react";
import { RiShieldCheckFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";

import { useParams } from "react-router-dom";
import { TimesheetChatViewById } from "../../../../../Redux/Thunks/Admin/TimesheetThunks";
import Loader from "../../../../../Utility/Loader/Loader";

export default function TimesheetSecureMessage() {
  const dispatch = useDispatch();

  const { id, code } = useParams();

  const MsgByIdData = useSelector((state) => state?.timesheet?.chatById);
  const loading = useSelector(
    (state) => state?.timesheet?.loading?.TimesheetChatViewById
  );

  useEffect(() => {
    dispatch(TimesheetChatViewById({ id, id2: code }));
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
          <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
            <div className="flex justify-center mb-4">
              <RiShieldCheckFill className="text-green-600 w-16 h-16" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Secure Message
            </h2>
            <p className="text-gray-600 mb-6">{MsgByIdData?.message}</p>
          </div>
        </div>
      )}
    </>
  );
}
