import * as XLSX from "xlsx";

import { useEffect } from "react";
import TicketsCategoryFilter from "./TicketsCategoryFilter";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useDispatch, useSelector } from "react-redux";
import { TicketByCategories } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";

const TicketsByCategory = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);

  const { ticketsByCategory, loading } = useSelector(
    (state) => state.ticketing
  );

  useEffect(() => {
    dispatch(TicketByCategories());
  }, [dispatch]);

  const isLoading = loading?.TicketByCategories;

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

  const filtersFromURL = {
    Search: searchParams.get("Search") || "",
    Page: searchParams.get("Page") || 1,
    StartDate: searchParams.get("StartDate") || "",
    EndDate: searchParams.get("EndDate") || "",
  };

  const getTickets = (filters = {}) => {
    dispatch(TicketByCategories(filters));
  };

  useEffect(() => {
    getTickets(filtersFromURL);
  }, []);

  const handleExport = (filters) => {
    const exportData = ticketsByCategory?.data?.map((item) => ({
      Category: item.CategoryName,
      "Total Tickets": item.TicketCount,
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Tickets By Category");
    XLSX.writeFile(workbook, "TicketsByCategory.xlsx");
  };

  const handleCategoryClick = (id) => {
    navigate(`/admin/ticketing-system/tickets?Category=${id}`, {
      replace: true,
    });
    // getTickets({ CategoryName: CategoryName, Page: 1 });
  };

  return (
    <>
      <UseTitle formattedTitle="Ticket Category | Ticketing System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          <div className="container-fluid mt-[5px]">
            <div className="py-1 mt-1">
              <h4>Tickets By Category</h4>
            </div>
            <div className="mt-2">
              <TicketsCategoryFilter
                onFilter={getTickets}
                onExport={handleExport}
              />
              <div>
                <div className="col-xl-12">
                  <div className="card mb-2">
                    <div className="card-body user-tkt p-2">
                      <div className="live-preview">
                        <div className="table-responsive">
                          <table className="table table-striped table-nowrap align-middle mb-0">
                            <thead className="table-light">
                              <tr>
                                <th scope="col">Category</th>
                                <th scope="col">Total</th>
                              </tr>
                            </thead>
                            <tbody>
                              {isLoading ? (
                                <tr>
                                  <td colSpan="2" className="text-center">
                                    Loading...
                                  </td>
                                </tr>
                              ) : ticketsByCategory?.data?.length > 0 ? (
                                ticketsByCategory?.data?.map((item, index) => (
                                  <tr key={index}>
                                    {/* <td>{item.CategoryName}</td> */}
                                    <td
                                      className="cursor-pointer text-[#007bff] underline"
                                      onClick={() =>
                                        handleCategoryClick(item.CategoryId)
                                      }
                                    >
                                      {item.CategoryName}
                                    </td>
                                    <td>{item.TicketCount}</td>
                                  </tr>
                                ))
                              ) : (
                                <NoDataFound colSpan={2} />
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Pagination
                handlePageChange={handlePageChange}
                listingData={ticketsByCategory?.data}
                totalResults={ticketsByCategory?.total}
                totalPages={ticketsByCategory?.totalPages}
                currentPage={ticketsByCategory?.currentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TicketsByCategory;
