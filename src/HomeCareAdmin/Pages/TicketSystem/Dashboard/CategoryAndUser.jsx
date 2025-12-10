import React, { useEffect, useState } from "react";
import Pagination from "../../../../Utility/Pagination/Pagination";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Loader from "../../../../Utility/Loader/Loader";
import { useNavigate } from "react-router-dom";
import { Dashboard_CU } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useDispatch } from "react-redux";

export default function CategoryAndUser({
  CategoryUserData,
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

  const getTickets = (filters = {}) => {
    dispatch(Dashboard_CU(filters));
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

  const handleCategoryClick = (categoryName) => {
    navigate(
      `/admin/ticketing-system/categories?CategoryName=${categoryName}`,
      { replace: true }
    );
    getTickets({ CategoryName: categoryName, Page: 1 });
  };

  const filterByTabs = permissions
    ?.find((permission) => permission?.SystemName === "ticketing.system")
    ?.children?.find(
      (child) => child?.SystemName === "ticketing.system.tickets"
    );

  return (
    <>
      {filterByTabs && (
        <div className="col-xl-12">
          <div className="card card-height-100 brdr-radius card-animate">
            <div className="card-header  card-header-title align-items-center">
              <div className="row">
                <div className="col-6">
                  <h4 className="mb-0 text-theme-red fw-600">
                    Tickets by Category and User{" "}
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
                      <option value={7}>Last 7 Days</option>
                      <option value={30}>Last 30 Days</option>
                      <option value={90}>Last 90 Days</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-body">
              <div className="p-2">
                <div className="table-responsive table-card">
                  <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                    <thead className="table-light">
                      <tr>
                        <th>Category</th>
                        <th>User</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading?.Dashboard_CU ? (
                        <tr>
                          <td colSpan="5" className="text-center">
                            <Loader />
                          </td>
                        </tr>
                      ) : CategoryUserData?.data?.length > 0 ? (
                        CategoryUserData?.data?.map((item, index) => (
                          <tr key={index}>
                            <td
                              className="cursor-pointer text-[#007bff] underline"
                              onClick={() => handleCategoryClick(item.Category)}
                            >
                              {item.Category}
                            </td>
                            <td>{item.User}</td>
                            <td>{item.TicketTypeFieldLabel}</td>
                            <td>
                              <div className="max-h-[50px] overflow-y-auto break-words">
                                {item.Description}
                              </div>
                            </td>
                            <td>
                              <div className="max-h-[50px] overflow-y-auto break-words">
                                {item.Note}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <NoDataFound colSpan={5} />
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              <Pagination
                handlePageChange={handlePageChange}
                listingData={CategoryUserData?.data}
                totalResults={CategoryUserData?.total}
                totalPages={CategoryUserData?.totalPages}
                currentPage={CategoryUserData?.currentPage}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
