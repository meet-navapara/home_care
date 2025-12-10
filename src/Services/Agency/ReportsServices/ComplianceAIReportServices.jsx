import { get } from "../../ApiBase";
import API_ENDPOINTS from "../../ApiEndPoints";

export const GetComplianceAPI = (params) =>
  get(API_ENDPOINTS.REPORTS.COMPLIANCE_AI_REPORT.GET, params);

export const GetComplianceAiReportByIdAPI = (filterData) => { 
  const { organizationId, data } = filterData;  
  return get(
    API_ENDPOINTS.REPORTS.COMPLIANCE_AI_REPORT.GET_BY_ID(organizationId),
    data  
  );
};

export const GetAgencyFilterDropdownAPI = (params) =>
  get(
    API_ENDPOINTS.REPORTS.COMPLIANCE_AI_REPORT.GET_AGENCIES_LIST_FILTER,
    params
  );
