import React, { useEffect } from "react";
import { BiArrowBack, BiHelpCircle } from "react-icons/bi";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { TimeSheetGroupVisit } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Loader from "../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Pagination from "../../../../Utility/Pagination/Pagination";
import NeedHelpModal from "./NeedHelpModal";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { jwtDecode } from "jwt-decode";
import { UCWords } from "../../../../Utility/UCWords/UCWords";

export default function GroupVisit() {
  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const listData = useSelector((state) => state?.timesheet?.groupVisit);
  const loading = useSelector(
    (state) => state?.timesheet?.loading?.TimeSheetGroupVisit
  );
  const groupVisit = async () => {
    await dispatch(TimeSheetGroupVisit({ "x-guest-access": true }))
      .unwrap()
      .catch((error) => {
        if (error?.errorType == "UnauthorizedException") {
          navigate(`/guest-login/${id}`);
          localStorage.removeItem("authToken");
        }
      });
  };

  useEffect(() => {
    groupVisit();
  }, []);

  const handlePageChange = (newPage) => {
    // Update the filters with the new page

    setSearchParams((prevParams) => {
      // Create a copy of the current search params
      const updatedParams = new URLSearchParams(prevParams);
      if (filters["Page"]) {
        updatedParams.set("Page", newPage); // Add or update the parameter
      }
      const paramsObject = {};
      updatedParams.forEach((value, key) => {
        paramsObject[key] = value;
      });

      // Return the updated params object
      return updatedParams;
    });
  };

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "visitSubmitted" && event.newValue === "true") {
        groupVisit();
        localStorage.removeItem("visitSubmitted");
      }
    };

    const handleVisitSubmitted = () => {
      groupVisit();
      localStorage.removeItem("visitSubmitted");
    };

    window.addEventListener("storage", handleStorageChange); // for cross-tab
    window.addEventListener("visit-submitted", handleVisitSubmitted); // for same-tab

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("visit-submitted", handleVisitSubmitted);
    };
  }, []);

  let tableContent;

  if (listData?.data?.length > 0) {
    tableContent = listData?.data?.map((item, i) => (
      <tr key={item.UniqueCode}> 
        <td data-label="Visit Date">
          {DateFromISOString(item.WeekStart)} -{" "}
          {DateFromISOString(item.WeekEnd)}
        </td>
        <td data-label="Patient Name">{UCWords(item.PatientName)}</td>
        <td className="text-center">
          <a
            href={`/group-t/${item.UniqueCode}`}
            data-tooltip="View Timesheet"
            className="btn btn-success btn-success-new btn-sm me-1"
          >
            <i className="ri-eye-line label-icon align-middle"></i>
          </a>
        </td>
      </tr>
    ));
  } else {
    tableContent = <NoDataFound colSpan={4} />;
  }

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          {" "}
          <div className="main-content w-full ml-0">
            <div className="container-fluid">
              <div className="my-10 px-5 max-sm:!px-3 py-3 bg-white rounded-xl max-w-[1400px] mx-auto shadow-md relative">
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
                            alt="logo"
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
                  <Link
                    to={`/single-visit`}
                    className="btn btn-light border-success"
                  >
                    Single Visits
                  </Link>
                  <Link to={`/group-visit`} className="btn btn-success">
                    Group by Week
                  </Link>
                </div>

                <div className="table-responsive pb-2 singleTimesheetList">
                  <table className="table table-striped align-middle mb-0 service-table table-bordered">
                    <thead className="table-light sticky top-[-1px] bg-[#f4e5e5]">
                      <tr className="bg-green">
                        <th>Week</th>
                        <th>Patient Name</th>

                        <th className="text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr className="relative bg-white h-[300px]">
                          <td colSpan={4}>
                            <Loader />
                          </td>
                        </tr>
                      ) : listData?.data?.length > 0 ? (
                        listData?.data?.map((item, i) => (
                          <tr key={item.UniqueCode}> 
                            <td data-label="Visit Date">
                              {DateFromISOString(item.WeekStart)} -{" "}
                              {DateFromISOString(item.WeekEnd)}
                            </td>
                            <td data-label="Patient Name">
                              {UCWords(item.PatientName)}
                            </td>
                            <td className="text-center">
                              <a
                                href={`/group-t/${item.UniqueCode}`}
                                data-tooltip="View Timesheet"
                                className="btn btn-success btn-success-new btn-sm me-1"
                              >
                                <i className="ri-eye-line label-icon align-middle"></i>
                              </a>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <NoDataFound colSpan={4} />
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
