import React from "react";

import { deleteAgency } from "../../../../Redux/Thunks/AgencyThunks/AgencyThunks";
import ConfirmationModal from "../../../../Utility/ConfirmationModal/ConfirmationModal";

export default function DeleteAgency({ id, data, agencyListing }) {
  return (
    <ConfirmationModal
      id={id}
      entityId={id}
      entityName={`${data?.OrganizationName} Agency`}
      modalId={`deleteAgency${id}`}
      title="Delete Agency"
      message={`Do you want to delete ${data?.OrganizationName} Agency?`}
      action={deleteAgency}
      payloadKey="agencyId"
      buttonKey={`agencyDelete-${id}`}
      onSuccess={agencyListing}
      confirmButtonText="Yes"
      cancelButtonText="No"
      confirmButtonClass="btn btn-primary btn-primary-new btn-padding"
      cancelButtonClass="btn btn-danger btn-danger-new btn-padding"
    />
  );
}
