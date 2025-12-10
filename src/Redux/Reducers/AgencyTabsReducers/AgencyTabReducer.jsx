import { agencyHHAOffices } from "../../Thunks/EditAgencyThunks/AgencyMaintainThunks/HHAOfficesThunks";
import { agencyHHA } from "../../Thunks/EditAgencyThunks/AgencyMaintainThunks/HomeCareThunks";
import { agencyMessageDetails } from "../../Thunks/EditAgencyThunks/AgencyMaintainThunks/MessageDetailsThunks";
import { agencyOther } from "../../Thunks/EditAgencyThunks/AgencyMaintainThunks/OtherAPIThunks";
import { agencyAssignPermission } from "../../Thunks/EditAgencyThunks/AgencyMaintainThunks/PermissionThunks";
import { agencySMTP } from "../../Thunks/EditAgencyThunks/AgencyMaintainThunks/SMTPDetailsThunks";
import {
  agencyModuleList,
  getCustomTabs,
  getCustomTabsPermission,
} from "../../Thunks/EditAgencyThunks/AgencyMaintainThunks/UserModulesThunks";
import { createSimpleAsyncCases } from "../../Utils/ReduxHelpers";

const AgencyTabReducer = (builder) => {
  createSimpleAsyncCases(
    builder,
    agencyMessageDetails,
    "agencyMessageDetails",
    "messageDetails",
    {}
  );
  createSimpleAsyncCases(builder, agencySMTP, "agencySMTP", "smtp", {});
  createSimpleAsyncCases(builder, agencyHHA, "agencyHHA", "hha", {});
  createSimpleAsyncCases(builder, agencyOther, "agencyOther", "otherapi", {});
  createSimpleAsyncCases(
    builder,
    agencyAssignPermission,
    "agencyAssignPermission",
    "permission",
    []
  );
  createSimpleAsyncCases(
    builder,
    agencyModuleList,
    "agencyModuleList",
    "moduleList",
    []
  );
  createSimpleAsyncCases(
    builder,
    getCustomTabs,
    "getCustomTabs",
    "customTabs",
    []
  );
  createSimpleAsyncCases(
    builder,
    getCustomTabsPermission,
    "getCustomTabsPermission",
    "customTabsPermission",
    []
  );
  createSimpleAsyncCases(
    builder,
    agencyHHAOffices,
    "agencyHHAOffices",
    "offices",
    []
  );
};

export default AgencyTabReducer;
