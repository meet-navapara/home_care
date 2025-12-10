import { useDispatch, useSelector } from "react-redux";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Filter from "./Filter";
import { GetIncomingTicketEmails } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useEffect, useState } from "react";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import { useNavigate } from "react-router-dom";
import Loader from "../../../../Utility/Loader/Loader";
import Pagination from "../../../../Utility/Pagination/Pagination";
import DescriptionModelView from "./DescriptionModelView";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";

const IncomingTicketEmails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedEmail, setSelectedEmail] = useState(null);

  const incomingTicketEmails = useSelector(
    (state) => state?.ticketing?.incomig_ticket_emails
  );

  const loading = useSelector(
    (state) => state?.ticketing?.loading?.GetIncomingTicketEmails
  );

  const getIncomingTicketEmailsData = () => {
    const searchParams = new URLSearchParams(location.search);
    const paramsObject = {};

    searchParams.forEach((value, key) => {
      // If date, you can optionally convert format here (e.g., to ISO)
      paramsObject[key] = value;
    });

    // Add default page if not set
    if (!paramsObject.Page) {
      paramsObject.Page = 1;
    }

    dispatch(GetIncomingTicketEmails(paramsObject));
  };
  useEffect(() => {
    // Initial API call
    getIncomingTicketEmailsData();

    // Set interval to call it every 30 seconds
    const interval = setInterval(() => {
      getIncomingTicketEmailsData();
    }, 30000); // 30000 ms = 30 seconds

    // Cleanup on component unmount
    return () => clearInterval(interval);
  }, []);

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((value, key) => {
      paramsObject[key] = value;
    });
    getIncomingTicketEmailsData();
  };

  return (
    <>
      <UseTitle formattedTitle="Incoming Ticket Emails | Ticketing System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          <div className="container-fluid">
            <Filter getIncomingTicketEmailsData={getIncomingTicketEmailsData} />
            <div className="row mt-[30px]">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-tickets table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className>
                          <tr className="bg-green">
                            <th>Email</th>
                            <th>Subject </th>
                            <th>Receive Date</th>
                            <th className="w-160 text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {loading ? (
                            <td colSpan={7} className="relative h-[200px]">
                              <Loader />
                            </td>
                          ) : incomingTicketEmails?.data?.length > 0 ? (
                            incomingTicketEmails?.data?.map((item, index) => {
                              return (
                                <tr key={index + 1}>
                                  <td>{item?.Email}</td>
                                  <td>{item.Subject}</td>
                                  <td>
                                    {DateFromISOString(item.EmailReceivedAt)}{" "}
                                    {TimeFromISOString(item.EmailReceivedAt)}
                                    {/* {moment(item.EmailReceivedAt).format(
                                      "MM/DD/YYYY hh:mm A"
                                    )} */}
                                  </td>
                                  <td className="text-center">
                                    <button
                                      className="btn btn-success btn-sm me-1"
                                      onClick={() =>
                                        navigate(
                                          "/admin/ticketing-system/tickets/add-ticket",
                                          {
                                            state: {
                                              Subject: item.Subject,
                                              Description: item.Description,
                                              IncomingEmailId: item.Id,
                                              attachments:
                                                item.attachments || [],
                                              redirectTo:
                                                "/admin/ticketing-system/incoming-ticket-emails",
                                            },
                                          }
                                        )
                                      }
                                      data-tooltip="Add Ticket"
                                    >
                                      <i className="ri-add-circle-line"></i>
                                    </button>
                                    <button
                                      className="btn btn-info btn-info-new btn-sm"
                                      data-tooltip="View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#description-view-modal"
                                      onClick={() => setSelectedEmail(item)}
                                    >
                                      <i className="ri-eye-line  label-icon align-middle" />
                                    </button>
                                  </td>
                                </tr>
                              );
                            })
                          ) : (
                            <NoDataFound colSpan={7} />
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Pagination
              handlePageChange={handlePageChange}
              listingData={incomingTicketEmails?.data}
              totalResults={incomingTicketEmails?.total}
              totalPages={incomingTicketEmails?.totalPages}
              currentPage={incomingTicketEmails?.currentPage}
            />
          </div>
        </div>
      </div>
      <DescriptionModelView data={selectedEmail} />
    </>
  );
};

export default IncomingTicketEmails;
