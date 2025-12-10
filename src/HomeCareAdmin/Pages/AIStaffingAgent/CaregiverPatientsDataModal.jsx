import { useRef, useState, useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  PatientByFilterGet,
  CaregiversByCalenderGet,
} from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import NoDataFound from "../../../Utility/NoDataFound/NoDataFound";
import CustomCalendar from "../../../Utility/CustomCalendar/CustomCalendar";
import Loader from "../../../Utility/Loader/Loader";
import Pagination from "../../../Utility/Pagination/Pagination";
import { Link } from "react-router-dom";

export default function CaregiverPatientsDataModal({
  caregiverPatientsLabel,
  getPatientList,
  getCaregiverByFilter,
  filterData,
}) {
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [calendarTitle, setCalendarTitle] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [calendarLoading, setCalendarLoading] = useState(false);
  const [caregiverLoading, setCaregiverLoading] = useState(false);
  const [appliedSearch, setAppliedSearch] = useState("");
  const isPatients = caregiverPatientsLabel === "Patients";

  const listData = useSelector((state) =>
    isPatients
      ? state?.ai_staffing_agent?.get_patient_list
      : state?.ai_staffing_agent?.Caregiver_By_Filter_Get
  );

  const loading = useSelector((state) =>
    isPatients
      ? state?.ai_staffing_agent?.loading?.GetPatientList
      : state?.ai_staffing_agent?.loading?.CaregiverByFilterGet
  );

  const debounceRef = useRef(null);

  const callListApi = useCallback(
    ({ page = 1, search = "" } = {}) => {
      const params = {
        ...filterData,
        Page: page,
        Search: search,
      };
      if (isPatients) {
        getPatientList(params);
      } else {
        getCaregiverByFilter(params);
      }
    },
    [isPatients, getCaregiverByFilter, getPatientList, filterData]
  );

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
  };

  const doImmediateSearch = (value = searchValue) => {
    const q = (value ?? "").trim();
    setAppliedSearch(q);
    setCurrentPage(1);
    callListApi({ page: 1, search: q });
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    callListApi({ page: newPage, search: (appliedSearch ?? "").trim() });
  };

  const fetchCalendarData = async ({
    ID,
    startDate,
    endDate,
    setCaregiverLoading,
  }) => {
    if (!ID) return;
    if (setCaregiverLoading) {
      setCaregiverLoading(true);
    }
    setCalendarLoading(true);
    try {
      const thunkToCall = isPatients
        ? PatientByFilterGet
        : CaregiversByCalenderGet;
      const res = await dispatch(
        thunkToCall({ startDate, endDate, ID })
      ).unwrap();
      const payload = Array.isArray(res?.data ? res.data : res)
        ? res?.data ?? res
        : [];
      const events = payload.map((row, idx) => {
        const startStr =
          row.start ??
          row.Start ??
          row.ScheduleDateTime ??
          row.Date ??
          row.VisitDate ??
          row.date;
        const endStr = row.end ?? row.End ?? row.EndDate ?? row.endDate;
        const parseDate = (s) => {
          if (!s) return new Date();
          if (s instanceof Date && !isNaN(s.getTime())) return s;
          const d1 = new Date(s.includes("T") ? s : s.replace(" ", "T"));
          if (!isNaN(d1.getTime())) return d1;
          return new Date();
        };
        return {
          id: row.id ?? row.Id ?? row.ID ?? idx,
          title: row.Name,
          start: parseDate(startStr),
          end:
            parseDate(endStr) ||
            (() => {
              const sd = parseDate(startStr);
              return new Date(sd.getTime() + 60 * 60 * 1000);
            })(),
          raw: row,
        };
      });
      setCalendarEvents(events);
    } catch (err) {
      console.error(
        `${
          isPatients ? "PatientByFilterGet" : "CaregiversByCalenderGet"
        } failed:`,
        err
      );
      setCalendarEvents([]);
    } finally {
      if (setCaregiverLoading) {
        setCaregiverLoading(false);
      }
      setCalendarLoading(false);
    }
  };

  const handleViewClick = async (item) => {
    const ID = isPatients ? item?.PatientID : item?.CaregiverID;
    const now = new Date();
    const startDate = moment(now).startOf("month").format("YYYY-MM-DD");
    const endDate = moment(now).endOf("month").format("YYYY-MM-DD");
    setCalendarVisible(true);
    setSelectedId(ID);
    setCalendarTitle(item?.FullName ?? item?.FirstName ?? item?.LastName ?? "");
    await fetchCalendarData({
      ID,
      startDate,
      endDate,
      setCaregiverLoading,
    });
  };

  useEffect(() => {
    setSelectedId(selectedId);
  }, [selectedId]);

  const handleReset = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    setSearchValue("");
    setAppliedSearch("");
    setCurrentPage(1);
    setCalendarVisible(false);
    setCalendarEvents([]);
    setSelectedId(null);
    setCalendarTitle("");
    setCalendarLoading(false);
    callListApi({ page: 1, search: "" });
  };

  return (
    <div
      className="modal fade"
      id="searchResult"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="staticBackdropLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog searchModal">
        <div className="modal-content">
          <div className="modal-header p-2 pe-3 bg-light">
            <h5 className="modal-title text-white" id="staticBackdropLabel">
              {caregiverPatientsLabel}
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              onClick={() => {
                setCalendarVisible(false);
                setCalendarEvents([]);
                setSelectedId(null);
                setSearchValue("");
                setCurrentPage(1);
              }}
            />
          </div>
          {loading ? (
            <div className="modal-body h-[40vh] d-flex justify-content-center align-items-center">
              <Loader />
            </div>
          ) : (
            <>
              <div className="modal-body">
                <div className="row">
                  <div className="col-12 mb-3 d-flex items-center justify-between gap-3">
                    <div style={{ minWidth: 320, flex: "1 1 60%" }}>
                      <label
                        className="form-label-sm d-block mb-1"
                        htmlFor="search"
                      >
                        Search
                      </label>
                      <div className="d-flex gap-2">
                        <input
                          id="search"
                          className="form-control form-control-sm w-[30%]"
                          type="text"
                          placeholder={`Search by Name, Address, or ${
                            isPatients ? "PatientID" : "CaregiverID"
                          }`}
                          value={searchValue}
                          onChange={handleSearchChange}
                          style={{ minWidth: 260 }}
                        />
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => doImmediateSearch()}
                        >
                          Search
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={handleReset}
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                    {calendarVisible && (
                      <>
                        <div className="text-sm text-muted">
                          Calendar for:{" "}
                          <strong>{calendarTitle || selectedId}</strong>
                        </div>
                        <div className="text-sm flex items-center gap-2">
                          <span className="inline-block w-3 h-3 rounded-sm bg-[#B22222]"></span>
                          <span className="text-muted">Incomplete</span>
                        </div>
                        <div className="text-sm flex items-center gap-2">
                          <span className="inline-block w-3 h-3 rounded-sm bg-[#2E8540]"></span>
                          <span className="text-muted">Complete</span>
                        </div>
                      </>
                    )}
                  </div>
                  <div className={calendarVisible ? "col-lg-6" : "col-12"}>
                    <div className="table-responsive h-[600px] tableHomecareList">
                      <table className="table table-striped align-middle mb-0">
                        <thead>
                          <tr>
                            <th>
                              {isPatients ? "PatientID" : "Caregiver Code"}
                            </th>
                            <th>Coordinate</th>
                            <th>Lastname</th>
                            <th>Firstname</th>
                            <th width="15%">Phone</th>
                            <th>Language</th>
                            <th>Distance</th>
                            <th>View</th>
                          </tr>
                        </thead>
                        <tbody>
                          {listData?.data?.length > 0 ? (
                            listData?.data?.map((item, index) => (
                              <tr
                                key={index}
                                className={`${
                                  (isPatients &&
                                    selectedId === item.PatientID) ||
                                  (!isPatients &&
                                    selectedId === item.CaregiverID)
                                    ? "bg-blue-500 text-white [&>td]:!bg-blue-500 [&>td]:!text-white"
                                    : ""
                                }`}
                              >
                                <td>
                                  <Link
                                    className={`${
                                      (isPatients &&
                                        selectedId === item.PatientID) ||
                                      (!isPatients &&
                                        selectedId === item.CaregiverID)
                                        ? "text-white"
                                        : "text-primary "
                                    } font-semibold `}
                                    onClick={() => handleViewClick(item)}
                                  >
                                    {isPatients
                                      ? item.PatientID || "--"
                                      : item.Code || "--"}
                                  </Link>
                                </td>
                                <td>{item.Coordinate || "--"}</td>
                                <td>{item.LastName || "--"}</td>
                                <td>{item.FirstName || "--"}</td>
                                <td>{item.Phone || "--"}</td>
                                <td>{item.Language || "--"}</td>
                                <td>
                                  {item.Distance ? item.Distance + "mi" : "--"}
                                </td>
                                <td>
                                  <button
                                    className="btn btn-sm btn-primary"
                                    onClick={() => handleViewClick(item)}
                                  >
                                    <i className="ri-eye-line"></i>
                                  </button>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <NoDataFound colSpan={8} />
                          )}
                        </tbody>
                      </table>
                    </div>
                    <Pagination
                      handlePageChange={handlePageChange}
                      listingData={listData?.data}
                      totalResults={listData?.total}
                      totalPages={listData?.totalPages}
                      currentPage={currentPage}
                    />
                  </div>
                  {calendarVisible && (
                    <div className="col-lg-6">
                      <div className="card">
                        <div className="card-content">
                          <div className="card-body calendar-body border h-[600px] ">
                            {caregiverLoading ? (
                              <div className="w-full h-full flex items-center justify-center">
                                <Loader />
                              </div>
                            ) : (
                              <CustomCalendar
                                events={calendarEvents}
                                onMonthChange={async ({
                                  startDate,
                                  endDate,
                                }) => {
                                  if (!selectedId) return;
                                  await fetchCalendarData({
                                    ID: selectedId,
                                    startDate,
                                    endDate,
                                  });
                                }}
                                loading={calendarLoading}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="modal-footer bg-light py-2">
                <button
                  type="button"
                  className="btn btn-info py-1"
                  data-bs-dismiss="modal"
                  onClick={() => {
                    setCalendarVisible(false);
                    setCalendarEvents([]);
                    setSelectedId(null);
                    setSearchValue("");
                    setCurrentPage(1);
                  }}
                >
                  Close
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
