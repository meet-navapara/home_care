import React, { useEffect, useState } from "react";
import Pagination from "../../../../Utility/Pagination/Pagination";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Loader from "../../../../Utility/Loader/Loader";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Dashboard_AR } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";

export default function AwaitingResolution({
  AwaitingResolutionData,
  loading,
  permissions,
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const searchParams = new URLSearchParams(location.search);

  const [selectedFilter, setSelectedFilter] = useState(
    searchParams.get("days") || "1"
  );

  const filtersFromURL = {
    days: searchParams.get("days") || "1",
    Page: searchParams.get("Page") || 1,
  };

  const getTickets = (filters = {}) => {
    dispatch(Dashboard_AR(filters));
  };

  useEffect(() => {
    getTickets(filtersFromURL);
  }, []);

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedFilter(value);
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("days", value);
    updatedParams.set("Page", 1);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((v, k) => {
      paramsObject[k] = v;
    });
    getTickets(paramsObject);
  };

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((value, key) => {
      paramsObject[key] = value;
    });
    getTickets(paramsObject);
  };

  const filterByTabs = permissions?.find(
    (permission) => permission?.SystemName === "ticketing.system"
  )?.children;

  const filterByPermission = filterByTabs?.map((tab) => tab?.SystemName);

  const handleTicketClick = (id) => {
    if (filterByPermission.includes("ticketing.system.tickets")) {
      navigate(`/admin/ticketing-system/tickets/view-ticket/${id}`);
    } else if (
      !filterByPermission.includes("ticketing.system.tickets") &&
      filterByPermission.includes("ticketing.system.mytickets")
    ) {
      navigate(`/admin/ticketing-system/my-tickets/view-ticket/${id}`);
    }
  };

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header card-header-title">
          <div className="row align-items-center ">
            <div className="col-auto">
              <h4 className="mb-0 text-theme-red fw-600">
                Tickets Awaiting Resolution
              </h4>
            </div>
            <div className="col-auto ms-auto">
              <div className="form-select-new">
                <select
                  className="form-select form-select-sm"
                  aria-label="Default select example"
                  value={selectedFilter}
                  onChange={handleFilterChange}
                >
                  <option value={1}>Today</option>
                  <option value={3}>3 Days</option>
                  <option value={5}>5 Days</option>
                  <option value={7}>7 Days</option>
                  <option value={30}>30 Days</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="card-body flex flex-col justify-between">
          <div className="table-responsive table-card">
            <table className="table table-centered table-striped-columns table-hover align-middle table-nowrap mb-0 ">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Note</th>
                  <th>Subject</th>
                  <th>Assigned To</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                {loading?.Dashboard_AR ? (
                  <tr>
                    <td colSpan="5" className="text-center">
                      <Loader />
                    </td>
                  </tr>
                ) : AwaitingResolutionData?.data?.length > 0 ? (
                  AwaitingResolutionData?.data?.map((item, index) => (
                    <tr key={index + 1}>
                    
                      <td
                        onClick={() => handleTicketClick(item.Id)}
                        className={`${
                          !filterByPermission.includes(
                            "ticketing.system.tickets"
                          ) &&
                          !filterByPermission.includes(
                            "ticketing.system.mytickets"
                          )
                            ? ""
                            : "cursor-pointer !text-[#007bff] underline"
                        }`}
                      >
                        #{item.TicketCode}
                      </td>
                      <td className="p-2">
                        <div className="max-h-[50px] overflow-y-auto whitespace-normal break-words">
                          {item.Note}
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="max-h-[50px] overflow-y-auto whitespace-normal break-words">
                          {item.Subject}
                        </div>
                      </td>

                      <td>{item.AssignUser}</td>
                      <td>{item.category}</td>
                    </tr>
                  ))
                ) : (
                  <NoDataFound colSpan={5} />
                )}
              </tbody>
            </table>
          </div>
          <Pagination
            handlePageChange={handlePageChange}
            listingData={AwaitingResolutionData?.data}
            totalResults={AwaitingResolutionData?.total}
            totalPages={AwaitingResolutionData?.totalPages}
            currentPage={AwaitingResolutionData?.currentPage}
          />
        </div>
      </div>
    </div>
  );
}
