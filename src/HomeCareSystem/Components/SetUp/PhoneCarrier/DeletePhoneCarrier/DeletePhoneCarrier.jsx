import React from "react";

import { useDispatch, useSelector } from "react-redux";

import { deletePhoneCarriers } from "../../../../../Redux/Thunks/SetupThunks/PhoneCarrierThunks";
import ConfirmationModal from "../../../../../Utility/ConfirmationModal/ConfirmationModal";

export default function DeletePhoneCarrier({ id, data, phoneCarrierListing }) {
 

  return (
    <ConfirmationModal
      id={id}
      entityId={id}
      entityName={`${data?.CarrierName} Carrier`}
      modalId={`deletePhoneCarrier${id}`}
      title="Delete Phone Carrier"
      message={`Do you want to delete ${data?.CarrierName} Carrier?`}
      action={deletePhoneCarriers}
      buttonKey={`phoneCarrierDelete-${id}`}
      payloadKey="id" // 👈 since your thunk expects `id`
      onSuccess={phoneCarrierListing}
      confirmButtonText="Yes"
      cancelButtonText="No"
      confirmButtonClass="btn btn-primary btn-primary-new btn-padding"
      cancelButtonClass="btn btn-danger btn-danger-new btn-padding"
    />
  );
}
