import { fetchAgencies } from "../../Thunks/AgencyThunks/AgencyThunks";
import {
  agencyUserData,
  agencyUserGetById,
} from "../../Thunks/AgencyUserThunk/AgencyUserThunk";
import { agencyGetById } from "../../Thunks/EditAgencyThunks/EditAgencyThunk";
import { createSimpleAsyncCases } from "../../Utils/ReduxHelpers"; // import createSimpleAsyncCases

const AgencyReducers = (builder) => {
  // 🔥 Fetch Agencies
  createSimpleAsyncCases(builder, fetchAgencies, "fetchAgencies", "agencies");

  // 🔥 Get Agency Details by ID
  createSimpleAsyncCases(
    builder,
    agencyGetById,
    (action) => `agencyGetById-${action.meta.arg}`,
    "selectedAgency"
  );

  // 🔥 Get Agency User
  createSimpleAsyncCases(
    builder,
    agencyUserData,
    (action) => `agency_user-${action.meta.arg.AgencyId}`,
    "agencyUser"
  );

  // 🔥 Get Agency User Details by ID
  createSimpleAsyncCases(
    builder,
    agencyUserGetById,
    (action) => `agencyUserGetById-${action.meta.arg}`,
    "agencyUser"
  );
};

export default AgencyReducers;
