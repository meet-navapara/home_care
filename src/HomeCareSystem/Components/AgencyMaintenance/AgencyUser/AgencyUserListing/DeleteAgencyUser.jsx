import React from "react";
import { useDispatch, useSelector } from "react-redux";

import { deleteAgencyUser } from "../../../../../Redux/Thunks/AgencyUserThunk/AgencyUserThunk";
import ConfirmationModal from "../../../../../Utility/ConfirmationModal/ConfirmationModal";

export default function DeleteAgencyUser({ id, agencyUserListing, data }) {
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.apiStatus);
  const DeleteListing = async (id) => {
    await dispatch(
      deleteAgencyUser({ agencyId: id, buttonKey: `agencyUserDelete-${id}` })
    )
      .unwrap()
      .then(() => {
        document.getElementById(`delete-agency-close${id}`).click();
        agencyUserListing();
      });
  };

  return (
    <ConfirmationModal
      id={id}
      entityId={id}
      entityName={`${data?.FirstName} ${data?.LastName} user`}
      modalId={`deleteAgencyUser${id}`}
      title="Delete Agency User"
      message={`Do you want to delete ${data?.FirstName} ${data?.LastName} user?`}
      action={deleteAgencyUser}
      buttonKey={`agencyUserDelete-${id}`}
      payloadKey="agencyId" // 👈 as expected by the thunk
      onSuccess={agencyUserListing}
      confirmButtonText="Yes"
      cancelButtonText="No"
      confirmButtonClass="btn btn-primary btn-primary-new btn-padding"
      cancelButtonClass="btn btn-danger btn-danger-new btn-padding"
    />
  );
}
