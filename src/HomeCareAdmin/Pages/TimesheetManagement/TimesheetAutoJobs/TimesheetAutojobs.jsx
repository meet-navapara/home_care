import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  GetAutoJobs,
  GetDescipline,
  UpdateAutoJobs,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import Loader from "../../../../Utility/Loader/Loader";
import { SystemMaster } from "../../../../Redux/Thunks/AuthThunks";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function TimesheetAutojobs() {
  const dispatch = useDispatch();

  const autoJobsData = useSelector((state) => state.timesheet.auto_jobs);
  const desciplineData = useSelector((state) => state.timesheet?.descipline);
  const loading = useSelector((state) => state.timesheet.loading);
  console.log(loading);

  const staticData = useSelector((state) => state?.auth?.static_fields);

  const timeRange = staticData?.filter((item) => {
    return item.Type == "AutoJob";
  });

  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.update_autojobs
  );

  const [jobs, setJobs] = useState([]);

  const getAutoJobs = () => {
    dispatch(GetAutoJobs());
  };
  const static_Fields = () => {
    dispatch(SystemMaster());
  };
  const getAllDescpline = () => {
    dispatch(GetDescipline());
  };
  useEffect(() => {
    getAutoJobs();
    static_Fields();
    getAllDescpline();
  }, []);

  // Sync local state with Redux data
  useEffect(() => {
    if (desciplineData?.length) {
      const formatted = desciplineData.map((item) => {
        const matchedJob = autoJobsData.find((x) => x.Discipline === item);
        return {
          Discipline: item,
          TimeRange: matchedJob?.TimeRange || "",
          CronStatus: matchedJob?.CronStatus ?? false,
          CronScheduleTime: matchedJob?.CronScheduleTime || "",
        };
      });
      setJobs(formatted);
    }
  }, [desciplineData, autoJobsData]);

  const handleSelectChange = (index, value) => {
    const updatedJobs = [...jobs];
    updatedJobs[index].TimeRange = value;
    setJobs(updatedJobs);
  };
  const handleTimeChange = (index, value) => {
    const updatedJobs = [...jobs];
    updatedJobs[index].CronScheduleTime = value;
    setJobs(updatedJobs);
  };
  const handleCronToggle = (index) => {
    const updatedJobs = [...jobs];
    updatedJobs[index].CronStatus = !updatedJobs[index].CronStatus;
    setJobs(updatedJobs);
  };

  const onUpdateSubmit = () => {
    const updatePayload = jobs.map(
      ({ Discipline, TimeRange, CronStatus, CronScheduleTime }) => ({
        Discipline,
        TimeRange,
        CronStatus,
        CronScheduleTime: CronScheduleTime ? `${CronScheduleTime}:00` : "",
      })
    );

    dispatch(
      UpdateAutoJobs({ formData: updatePayload, buttonKey: "update_autojobs" })
    )
      .unwrap()
      .then(() => getAutoJobs());
  };

  return (
    <>
      <UseTitle formattedTitle="Auto Jobs | Timesheet Management" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid relative">
            {loading?.GetAutoJobs || loading?.GetDescipline ? (
              <div className=" h-[75vh]">
                <Loader />
              </div>
            ) : (
              <div className="mt-20">
                <div className="row">
                  <div className="col-12 text-end mb-2">
                    <button
                      className="btn btn-success flex items-center gap-1 ms-auto btn-success-new shadow merge_ticket btn-padding"
                      onClick={onUpdateSubmit}
                      disabled={btnLoader}
                    >
                      {btnLoader && (
                        <span
                          className="spinner-border spinner-border-sm"
                          role="status"
                          aria-hidden="true"
                        ></span>
                      )}{" "}
                      Update
                    </button>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12">
                    <div className="card mb-3">
                      <div className="card-body ">
                        <div className="table-responsive">
                          <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                            <thead className="table-light">
                              <tr className="bg-green">
                                <th>Discipline</th>
                                <th>Time Range</th>
                                <th>Cron Status On/Off</th>
                                <th>Cron Schedule Time</th>
                              </tr>
                            </thead>

                            <tbody>
                              {desciplineData?.length > 0 && desciplineData ? (
                                desciplineData?.map((item, i) => {
                                  const found = autoJobsData.find(
                                    (x) => x.Discipline === item && x.TimeRange
                                  );
                                  return (
                                    <tr key={i + 1}>
                                      <td className="p-2">{item}</td>

                                      <td className="p-2">
                                        {" "}
                                        {found ? (
                                          <select
                                            className="form-select form-select-sm"
                                            aria-label="Select TimeRange"
                                            defaultValue={found.TimeRange}
                                            onChange={(e) =>
                                              handleSelectChange(
                                                i,
                                                e.target.value
                                              )
                                            }
                                          >
                                            <option value="">
                                              Select TimeRange
                                            </option>
                                            {timeRange?.map((range, index) => (
                                              <option
                                                key={index}
                                                value={range.FieldValue}
                                              >
                                                {range.FieldLabel}
                                              </option>
                                            ))}
                                          </select>
                                        ) : (
                                          <select
                                            className="form-select form-select-sm "
                                            aria-label="Default select example"
                                            value={item.TimeRange}
                                            onChange={(e) =>
                                              handleSelectChange(
                                                i,
                                                e.target.value
                                              )
                                            }
                                          >
                                            <option value="" selected>
                                              Select TimeRange
                                            </option>
                                            {timeRange?.map((item, i) => {
                                              return (
                                                <option
                                                  key={i + 1}
                                                  value={item.FieldValue}
                                                >
                                                  {item.FieldLabel}
                                                </option>
                                              );
                                            })}
                                          </select>
                                        )}
                                      </td>
                                      <td className="p-2">
                                        {" "}
                                        <label className="inline-flex items-center cursor-pointer">
                                          <input
                                            autoComplete="off"
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={
                                              jobs[i]?.CronStatus || false
                                            }
                                            onChange={() => handleCronToggle(i)}
                                          />
                                          <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
                                        </label>
                                      </td>
                                      <td className="p-2">
                                        {" "}
                                        <label className="inline-flex items-center cursor-pointer">
                                          <input
                                            autoComplete="off"
                                            type="time"
                                            className="form-control form-control-sm"
                                            value={
                                              jobs[i]?.CronScheduleTime || ""
                                            }
                                            onChange={(e) =>
                                              handleTimeChange(
                                                i,
                                                e.target.value
                                              )
                                            }
                                          />
                                        </label>
                                      </td>
                                    </tr>
                                  );
                                })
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
            )}
          </div>
          {/* End Page-content */}
        </div>
        {/* end main content*/}
      </div>

      {/* model start for add button */}

      {/* model start for add button */}

      {/* model start for edit button */}

      {/* model start for edit button */}
    </>
  );
}
