import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  GetSMSAudit,
  GetSMSById,
  GetSMSFilterData,
} from "../../../../Redux/Thunks/ReportsThunks/SMSAuditThunks";
import Pagination from "../../../../Utility/Pagination/Pagination";
import Listing from "./Listing/Listing";
import Filter from "./Filter/Filter";
import { useSearchParams } from "react-router-dom";
import ViewModal from "./ViewModal";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function SMSAudit() {
  const dispatch = useDispatch();

  const { smsAudit, loading } = useSelector((state) => state?.reports);

  const filterData = useSelector((state) => state?.reports?.sms_filter_data);
  const selectedData = useSelector((state) => state?.reports?.selectedData);

  const [searchParams, setSearchParams] = useSearchParams();
  const parsedParams = {
    OrganizationName: searchParams.get("OrganizationName") || "",
    Module: searchParams.get("Module") || "",
    Provider: searchParams.get("Provider") || "",
    StartDate: searchParams.get("StartDate") || "",
    EndDate: searchParams.get("EndDate") || "",
  };

  const smsAuditList = () => {
    // ReviewNotes Done:- P2 - We don't need params object

    dispatch(GetSMSAudit(parsedParams));
  };

  useEffect(() => {
    smsAuditList();
  }, [searchParams]);

  const smsfilterData = () => {
    dispatch(GetSMSFilterData());
  };

  useEffect(() => {
    smsfilterData();
  }, []);

  const getData = (id) => {
    dispatch(GetSMSById(id));
  };

  return (
    <>
      <UseTitle formattedTitle="SMS Audit" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <Filter
              searchParams={searchParams}
              setSearchParams={setSearchParams}
              filterData={filterData}
            />
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>Organization Name</th>
                            <th>API Provider</th>
                            <th>System Module</th>

                            <th>Date</th>
                            <th>SMS Count</th>
                            <th>Cost</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <Listing
                          data={smsAudit}
                          getData={getData}
                          loading={loading}
                        />
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ViewModal data={selectedData} />
    </>
  );
}
