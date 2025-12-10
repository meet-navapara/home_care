import React, { useEffect } from "react";
import { BiHelpCircle, BiArrowBack } from "react-icons/bi";

import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { TimeSheetSingleVisit } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import moment from "moment";
import Pagination from "../../../../Utility/Pagination/Pagination";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Loader from "../../../../Utility/Loader/Loader";
import NeedHelpModal from "./NeedHelpModal";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import { jwtDecode } from "jwt-decode";
import { UCWords } from "../../../../Utility/UCWords/UCWords";

export default function SingleVisit() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const listData = useSelector((state) => state?.timesheet?.singleVisit);
  const loading = useSelector(
    (state) => state?.timesheet?.loading?.TimeSheetSingleVisit
  ); 

  const singleVisit = (params) => {
    // const params = { ...data, Id: localStorage.getItem("timesheetId") };
    dispatch(
      TimeSheetSingleVisit({
        params,
        headers: { "x-guest-access": true },
      })
    )
      .unwrap()
      .catch((error) => {
        if (error?.errorType === "UnauthorizedException") {
          navigate(`/guest-login/${id}`);
          localStorage.removeItem("authToken");
        }
      });
  };

  useEffect(() => {
    singleVisit();
  }, []);

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "visitSubmitted" && event.newValue === "true") {
        // Refresh the API or re-call the listing
        singleVisit(); // 👈 your API call here

        // Reset the flag
        localStorage.removeItem("visitSubmitted");
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handlePageChange = (newPage) => {
    setSearchParams((prevParams) => {
      const updatedParams = new URLSearchParams(prevParams);
      updatedParams.set("Page", newPage);
      return updatedParams;
    });

    // Prepare updated params object
    const updatedParamsObj = {};
    searchParams.forEach((value, key) => {
      updatedParamsObj[key] = value;
    });
    updatedParamsObj.Page = newPage;

    // Reuse your existing data fetcher instead of re-dispatching here
    singleVisit(updatedParamsObj);
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="main-content w-full ml-0">
            <div className="container-fluid">
              <div className="my-10 px-5 max-sm:!px-3 py-3 bg-white rounded-xl max-w-[1400px] mx-auto shadow-md relative">
                {/* Back Button */}
                {JSON.parse(localStorage.getItem("authToken"))?.redirect !=
                  "single-visit" && (
                  <div className="mb-3">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/t/${localStorage.getItem("timesheetId")}`)
                      }
                      className="btn btn-light border d-flex align-items-center gap-2"
                    >
                      <BiArrowBack className="text-lg" />
                      <span>Back</span>
                    </button>
                  </div>
                )}

                <div className="row">
                  <div className="col-xl-12">
                    <div className="text-center mt-2 mb-4">
                      <span className="logo-lg">
                        {(listData?.Logo || listData?.Logobase64) && (
                          <img
                            src={listData?.Logo || listData?.Logobase64}
                            alt=""
                            height={80}
                            className="h-[80px] w-[200px] object-contain mx-auto"
                          />
                        )}
                      </span>
                    </div>
                  </div>
                </div> 
                <div className="text-center mb-4">
                  <h1 className="mb-0 display-9 fw-semibold text-[25px] max-md:text-[18px] lh-base mb-2">
                    Welcome,{" "}
                    <span className="text-[#9c1510]">
                      {listData?.CaregiverName
                        ? UCWords(
                            jwtDecode(
                              JSON.parse(localStorage.getItem("authToken"))
                                ?.access_token
                            )?.CaregiverName
                          )
                        : ""}
                      !
                    </span>{" "}
                    We’re glad to have you back.
                  </h1>
                  <h4 className="max-md:!text-[14px] max-md:leading-[22px]">
                    {" "}
                    Your pending timesheets are listed below. You can complete
                    them at your convenience.
                  </h4>
                </div>

                <div className="gap-2 flex justify-center mb-3">
                  <Link to={`/single-visit`} className="btn btn-success">
                    Single Visits
                  </Link>
                  <Link
                    to={`/group-visit`}
                    className="btn btn-light border-success"
                  >
                    Group by Week
                  </Link>
                </div>

                <div className="table-responsive pb-2 singleTimesheetList">
                  <table className="table table-striped align-middle mb-0 service-table table-bordered">
                    <thead className="table-light sticky top-[-1px] bg-[#f4e5e5]">
                      <tr className="bg-green">
                        <th>Visit Date</th>

                        <th>Patient Name</th>

                        <th>Schedule Time</th>
                        <th className="text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {listData?.data?.length > 0 ? (
                        listData?.data?.map((item, index) => (
                          <tr key={index + 1}>
                            <td data-label="Visit Date">
                              {DateFromISOString(item.VisitDate)}
                            </td>
                            <td data-label="Patient Name">
                              {UCWords(item.PatientName)}
                            </td>
                            <td data-label="Schedule Time">
                              {TimeFromISOString(item.ScheduledStartTime)} -{" "}
                              {TimeFromISOString(item.ScheduledEndTime)}
                            </td>
                            <td className="text-center">
                              <button
                                data-tooltip="View Timesheet"
                                className="btn btn-success btn-success-new btn-sm me-1"
                                // onClick={() => {
                                //   navigate(`/t/${item.UniqueCode}`);
                                // }}
                                onClick={() =>
                                  navigate(
                                    `/t/${item.UniqueCode}${location.search}${
                                      location.search ? "&" : "?"
                                    }PageNum=${item?.row_num}`
                                  )
                                }
                              >
                                <i className="ri-eye-line label-icon align-middle"></i>
                              </button>
                            </td>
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
                  listingData={listData?.data}
                  totalResults={listData?.total}
                  totalPages={listData?.totalPages}
                  currentPage={listData?.currentPage}
                />
                <div className="">
                  <button
                    data-bs-toggle="modal"
                    data-bs-target="#needHelpModal"
                    className="bg-success-new p-2 pt0 text-3xl text-white text-center rounded-b-full absolute top-0 right-[50px]
                max-sm:right-[10px]"
                  >
                    <span className="text-xs block">
                      Need <br></br> Help
                    </span>
                    <BiHelpCircle className=" inline-block mt-1" />
                  </button>
                </div>
                {/* container-fluid */}
              </div>
            </div>
          </div>
          {/* Modal */}
          <NeedHelpModal videoUrl={listData?.supportVideoLink} />
        </>
      )}
    </>
  );
}
