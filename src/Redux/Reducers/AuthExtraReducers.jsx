import {
  DBCheckConfigure,
  getActiveSessions,
  getProfile,
  SystemMaster,
  SystemModules,
  userModules,
} from "../Thunks/AuthThunks";
import { createSimpleAsyncCases } from "../Utils/ReduxHelpers"; // import the helper

export const AuthExtraReducers = (builder) => {
  // Handle getProfile
  createSimpleAsyncCases(builder, getProfile, "getProfile", "profile");

  // Handle SystemModules
  createSimpleAsyncCases(builder, SystemModules, "SystemModules", "permission");

  // Handle userModules
  createSimpleAsyncCases(
    builder,
    userModules,
    "userModules",
    "user_permission"
  );

  // Handle SystemMaster
  createSimpleAsyncCases(
    builder,
    SystemMaster,
    "SystemMaster",
    "static_fields"
  );
  createSimpleAsyncCases(
    builder,
    DBCheckConfigure,
    "DBCheckConfigure",
    "db_check"
  );
  createSimpleAsyncCases(
    builder,
    getActiveSessions,
    "getActiveSessions",
    "get_Active_Sessions"
  );
};
