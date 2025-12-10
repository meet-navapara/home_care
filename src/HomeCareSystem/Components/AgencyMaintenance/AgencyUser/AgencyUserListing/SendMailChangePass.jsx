import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { ForgetPasswordById } from "../../../../../Redux/Thunks/AuthThunks";
import ConfirmationModal from "../../../../../Utility/ConfirmationModal/ConfirmationModal";

export default function SendMailChangePass({ id }) {
  return (
    <ConfirmationModal
      id={id}
      entityId={id}
      entityName="User" // Optional: You can show email, name, etc.
      modalId={`sendmail${id}`}
      title="Reset Password"
      message="Do you want to Reset Password ?"
      action={ForgetPasswordById}
      buttonKey={`change-pswrd${id}`}
      payloadKey="id"
      onSuccess={() => { 
      }}
      confirmButtonText="Yes"
      cancelButtonText="No"
      confirmButtonClass="btn btn-primary btn-primary-new btn-padding"
      cancelButtonClass="btn btn-danger btn-danger-new btn-padding"
    />
  );
}
