import * as XLSX from "xlsx";
import React, { useEffect } from "react";
import TicketUserFilter from "./TicketUserFilter";
import { useDispatch, useSelector } from "react-redux";
import { TicketByUsers } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { Navigate, useNavigate } from "react-router-dom";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Loader from "../../../../Utility/Loader/Loader";

const TicketsByUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);

  const { ticketsByUser, loading } = useSelector((state) => state.ticketing);

  useEffect(() => {
    dispatch(TicketByUsers());
  }, [dispatch]);

  const isLoading = loading?.TicketByUsers;

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((value, key) => {
      paramsObject[key] = value;
    });
  };

  const filtersFromURL = {
    Name: searchParams.get("Name")?.trim() || "",
    StartDate: searchParams.get("StartDate")?.trim() || "",
    EndDate: searchParams.get("EndDate")?.trim() || "",
    Page: searchParams.get("Page") || 1,
  };

  const getTickets = (filters = {}) => {
    dispatch(TicketByUsers(filters));
  };

  useEffect(() => {
    getTickets(filtersFromURL);
  }, []);

  const handleExport = (filters) => {
    const exportData = ticketsByUser?.data?.map((user) => ({
      "User Name": user.UserName,
      "Closed Tickets": user.ClosedTickets,
      "Open Tickets": user.OpenTickets,
      "Average Processing Time (Days)": user.AvgProcessingTime,
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Tickets By User");

    XLSX.writeFile(workbook, "TicketsByUser.xlsx");
  };

  const handleCategoryClick = (id, count, status) => {
    console.log(count);
    if (count > 0) {
      const link =
        status === 3
          ? `/admin/ticketing-system/tickets?Status=3&AssignUser=${id}`
          : `/admin/ticketing-system/tickets?Status=1&AssignUser=${id}`;
      navigate(link, { replace: true });
      getTickets({ Page: 1 });
    }
  };

  return (
    <>
      <UseTitle formattedTitle="Ticket User | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="py-1 mt-1">
              <h4>Tickets By Users</h4>
            </div>
            <div className="mt-2">
              <TicketUserFilter onFilter={getTickets} onExport={handleExport} />
              <div>
                <div className="col-xl-12">
                  <div className="card mb-2">
                    <div className="card-body user-tkt p-2">
                      <div className="live-preview">
                        <div className="table-responsive mb-0">
                          <table className="table table-striped table-nowrap align-middle mb-0">
                            <thead className="table-light">
                              <tr>
                                <th scope="col">User Name</th>
                                <th scope="col">Closed Tickets</th>
                                <th scope="col">Open Tickets</th>
                                <th scope="col">
                                  Average Processing Time (Days)
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {isLoading ? (
                                <tr className="relative h-[300px]">
                                  <Loader />
                                </tr>
                              ) : ticketsByUser?.data?.length > 0 ? (
                                ticketsByUser.data.map((user, index) => (
                                  <tr key={index}>
                                    <td>{user.UserName}</td>
                                    <td
                                      className="cursor-pointer text-[#007bff] underline"
                                      onClick={() =>
                                        handleCategoryClick(
                                          user?.UserId,
                                          user.ClosedTickets,
                                          3
                                        )
                                      }
                                    >
                                      {user.ClosedTickets}
                                    </td>
                                    <td
                                      className="cursor-pointer text-[#007bff] underline"
                                      onClick={() =>
                                        handleCategoryClick(
                                          user?.UserId,
                                          user.OpenTickets,
                                          1
                                        )
                                      }
                                    >
                                      {user.OpenTickets}
                                    </td>
                                    <td>{user.AvgProcessingTime}</td>
                                  </tr>
                                ))
                              ) : (
                                <NoDataFound colSpan={4} />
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
                listingData={ticketsByUser?.data}
                totalResults={ticketsByUser?.total}
                totalPages={ticketsByUser?.totalPages}
                currentPage={ticketsByUser?.currentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TicketsByUser;
