import { createSimpleAsyncCases } from "../../Utils/ReduxHelpers";
import {
  HhaLookup,
  SetUpGet,
  GetCaregiverList,
  GetPatientList,
  DashboardCardsGet,
  PatientByFilterGet,
  CaregiverByFilterGet,
  CaregiverCallLogs,
  CaregiverTextLogs,
  GetLogs,
  GetLogsById,
  CaregiversByCalenderGet,
  GetCaregiverLanguage,
  GetCordinators,
  GetFillSpecificShifts,
  GetEmploymentType,
  GetPatientsById,
  GetCaregiverByShift,
  GetCordinatorsFillMaster,
  GetPatientsFillMasterById,
  GetFillMasterWeek,
  GetSecureMessage,
  GetScheduleShift,
  GetIntrestLink,
  GetFillMasterWeekSchedule,
  CaregiverScheduleShift,
  GetPlacementById,
  GetInterestedCaregiverList,
  GetPendingPlacementList,
} from "../../Thunks/Admin/AIStaffingAgentThunk";

const AIStaffingAgentReducers = (builder) => {
  createSimpleAsyncCases(
    builder,
    GetCaregiverList,
    "GetCaregiverList",
    "get_caregiver_list",
    []
  );
  createSimpleAsyncCases(
    builder,
    GetInterestedCaregiverList,
    "GetInterestedCaregiverList",
    "Get_Interested_Caregiver_List",
    []
  );
  createSimpleAsyncCases(
    builder,
    GetPendingPlacementList,
    "GetPendingPlacementList",
    "Get_Pending_Placement_List",
    []
  );
  createSimpleAsyncCases(
    builder,
    GetPatientList,
    "GetPatientList",
    "get_patient_list",
    []
  );

  createSimpleAsyncCases(builder, HhaLookup, "HhaLookup", "Hha_Lookup", []);

  createSimpleAsyncCases(builder, SetUpGet, "SetUpGet", "setup_get", []);

  createSimpleAsyncCases(
    builder,
    DashboardCardsGet,
    "DashboardCardsGet",
    "Dashboard_Cards_Get",
    []
  );

  createSimpleAsyncCases(
    builder,
    PatientByFilterGet,
    "PatientByFilterGet",
    "Patient_By_Filter_Get",
    []
  );

  createSimpleAsyncCases(
    builder,
    CaregiverByFilterGet,
    "CaregiverByFilterGet",
    "Caregiver_By_Filter_Get",
    []
  );

  createSimpleAsyncCases(
    builder,
    CaregiverCallLogs,
    "CaregiverCallLogs",
    "Caregiver_Call_Logs",
    []
  );

  createSimpleAsyncCases(
    builder,
    CaregiverTextLogs,
    "CaregiverTextLogs",
    "Caregiver_Text_Logs",
    []
  );
  createSimpleAsyncCases(builder, GetLogs, "GetLogs", "get_logs", []);
  createSimpleAsyncCases(
    builder,
    GetLogsById,
    "GetLogsById",
    "get_logs_by_id",
    []
  );
  createSimpleAsyncCases(
    builder,
    GetPlacementById,
    "GetPlacementById",
    "get_placement_by_id",
    []
  );

  createSimpleAsyncCases(
    builder,
    CaregiversByCalenderGet,
    "CaregiversByCalenderGet",
    "Caregivers_By_Calender_Get",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetCaregiverLanguage,
    "GetCaregiverLanguage",
    "Get_Caregiver_Language",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetCordinators,
    "GetCordinators",
    "Get_Cordinators",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetCordinatorsFillMaster,
    "GetCordinatorsFillMaster",
    "Get_Cordinators_Fill_Master",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetFillSpecificShifts,
    "GetFillSpecificShifts",
    "Get_Fill_Specific_Shifts",
    []
  );
  createSimpleAsyncCases(
    builder,
    GetCaregiverByShift,
    "GetCaregiverByShift",
    "Get_Caregiver_By_Shift",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetEmploymentType,
    "GetEmploymentType",
    "Get_Employment_Type",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetPatientsById,
    "GetPatientsById",
    "Get_Patients_By_Id",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetPatientsFillMasterById,
    "GetPatientsFillMasterById",
    "Get_Patients_Fill_Master_By_Id",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetFillMasterWeek,
    "GetFillMasterWeek",
    "Get_Fill_Master_Week",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetSecureMessage,
    "GetSecureMessage",
    "Get_Secure_Message",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetIntrestLink,
    "GetIntrestLink",
    "Get_Intrest_Link",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetScheduleShift,
    "GetScheduleShift",
    "Get_Schedule_Shift",
    []
  );

  createSimpleAsyncCases(
    builder,
    CaregiverScheduleShift,
    "CaregiverScheduleShift",
    "Caregiver_Schedule_Shift",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetFillMasterWeekSchedule,
    "GetFillMasterWeekSchedule",
    "Get_Fill_Master_Week_Schedule",
    []
  );
};

export default AIStaffingAgentReducers;
