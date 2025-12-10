import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RecentActivityLog } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import Loader from "../../../../Utility/Loader/Loader";
import Pagination from "../../../../Utility/Pagination/Pagination";
import activityImg from "../../../../assets/images/cargiver-chat.png";

export default function RecentActivity() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.notification.Recent_Activity_Log);
  const loading = useSelector(
    (state) => state.notification?.loading?.RecentActivityLog
  );
  const [selectFilter, setSelectFilter] = useState("today");

  const recentActivityLogData = (Page) => {
    dispatch(RecentActivityLog({ filterByDate: selectFilter, Page }));
  };

  useEffect(() => {
    recentActivityLogData();
  }, [selectFilter]);

  const handlePageChange = (page) => {
    recentActivityLogData(page);
  };
  return (
    <div className="col-xl-6">
      <div className="card card-recent-activity card-height-100 brdr-radius">
        <div className="card-header  card-header-title    d-flex justify-content-between align-items-center">
          <h4 className="mb-0 text-theme-red fw-600">Recent Activity</h4>
          <div className="form-select-new">
            <select
              className="form-select form-select-sm"
              aria-label="Default select example"
              onChange={(e) => setSelectFilter(e.target.value)}
              value={selectFilter}
            >
              <option value="today" selected>
                Today
              </option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>
        <div
          className="card-body loadmore-content flex flex-col justify-between pb-0 pt-3 list-grid-area dlab-scroll height370 recent-activity-wrapper"
          id="RecentActivityContent"
        >
          <div>
            <h4 className="mt-2 mb-3 capitalize">{selectFilter}</h4>
            <div
              className={` ${
                data?.data?.length > 5 ? "overflow-auto h-[300px]" : ""
              } `}
            >
              {loading ? (
                <Loader />
              ) : data?.data?.length > 0 ? (
                data?.data?.map((item, index) => (
                  <div
                    key={item.Id}
                    className={`${
                      (data?.data?.length === 1 && index === 0) ||
                      index === data?.data?.length - 1
                        ? ""
                        : "recent-activity"
                    } d-flex  mb-3`}
                  >
                    <span className="me-3 activity">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={17}
                        height={17}
                        viewBox="0 0 17 17"
                      >
                        <circle cx="8.5" cy="8.5" r="8.5" fill="#0a91d5" />
                      </svg>
                    </span>
                    <div className="d-flex align-items-center list-item-bx">
                
                      <div className=" w-100 d-flex justify-content-between">
                        <h6 className="mb-0 ft-14">{item.Message}</h6>
                        <p className="mb-0 text-muted recent-message-tb">
                          {TimeFromISOString(item.CreatedAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center flex justify-center">
                  <NoDataFound colSpan={2} content="No Data Found" />
                </div>
              )}
            </div>
          </div>
          <Pagination
            handlePageChange={handlePageChange}
            listingData={data?.data}
            totalResults={data?.total}
            totalPages={data?.totalPages}
            currentPage={data?.currentPage}
          />
        </div>
      </div>
    </div>
  );
}
