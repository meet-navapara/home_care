import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { ForgetPasswordById } from "../../../../Redux/Thunks/AuthThunks";
import ConfirmationModal from "../../../../Utility/ConfirmationModal/ConfirmationModal";

export default function SendMailChangePass({ id }) {
  const dispatch = useDispatch();

  return (
    <ConfirmationModal
      id={id}
      entityId={id}
      modalId={`sendmail-agency${id}`}
      title="Change Password"
      message="Do you want to Reset Password?"
      action={ForgetPasswordById}
      buttonKey={`change-pswrd${id}`}
      payloadKey="id" // or "agencyId" or anything your thunk expects
      confirmButtonText="Yes"
      cancelButtonText="No"
      onSuccess={() => { 
      }}
    />
  );
}
