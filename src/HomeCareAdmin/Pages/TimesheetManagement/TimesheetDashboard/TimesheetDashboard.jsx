import { useEffect, useState } from "react";
import {
  DisciplineChartComponent,
  TimesheetManagementChart,
} from "../../../../Chart/TimesheetManagementChart";
import {
  CaregiversIncomplete,
  TimeSheetCaregiversMost,
  TimeSheetCoordinator,
  TimeSheetCoordinatorChart,
  TimeSheetDisciplineChart,
  TimesheetEditReq,
  TimeSheetMgmtDashboard,
  VisitsPastTimelyFiling,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import { useDispatch, useSelector } from "react-redux";
import TimesheetMostSubmission from "./TimesheetMostSubmission";
import TimesheetVisitsPastTimelyFiling from "./TimesheetVisitsPastTimelyFiling";
import Loader from "../../../../Utility/Loader/Loader";
import CaregiverIncompleteTimesheet from "./CaregiverIncompleteTimesheet";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import TimesheetEditRequests from "./TimesheetEditRequests";
import { Link } from "react-router-dom";
import { use } from "react";

export default function TimesheetDashboard() {
  // ReviewNotes:-P1- Combines all Dashboard Apis

  const dispatch = useDispatch();
  const data = useSelector((state) => state?.timesheet?.dashboard);
  const coordinators = useSelector((state) => state?.timesheet?.coordinators);
  const coordinatorsChart = useSelector(
    (state) => state?.timesheet?.coordinatorsChart
  );

  const disciplineChart = useSelector(
    (state) => state?.timesheet?.disciplineChart
  );

  const mostCaregiver = useSelector((state) => state?.timesheet?.mostCaregiver);
  const pastVisits = useSelector((state) => state?.timesheet?.pastVisits);
  const incompleteCaregiver = useSelector(
    (state) => state?.timesheet?.incompleteCaregiver
  );
  const editReqData = useSelector((state) => state?.timesheet?.editReqData);

  const loading = useSelector((state) => state?.timesheet?.loading);

  const [selectedCoordinator, setSelectedCoordinator] = useState("");
  const getCoordinateData = async (searchTerm = "", page) => {
    const result = await dispatch(
      TimeSheetCoordinator({
        Search: searchTerm,
        Page: page,
      })
    );
    return result.payload;
  };

  const dashboardData = () => {
    dispatch(TimeSheetMgmtDashboard());

    dispatch(TimeSheetDisciplineChart());
  };

  const caregiversIncomplete = (newPage) => {
    dispatch(CaregiversIncomplete({ Page: newPage }));
  };
  const timeSheetCaregiversMost = (newPage) => {
    dispatch(TimeSheetCaregiversMost({ Page: newPage }));
  };

  const pastTimelyFiling = (newPage) => {
    dispatch(VisitsPastTimelyFiling({ Page: newPage }));
  };

  const coordinatorData = () => {
    const data = { CoordinatorID: selectedCoordinator };
    dispatch(TimeSheetCoordinatorChart(data));
  };

  const editRequestData = (newPage) => {
    console.log("editReqData", data);
    if (data && data?.DisableEditRequestFlag?.DisableEditRequestFlag) {
      dispatch(TimesheetEditReq({ Page: newPage }));
    }
  };

  useEffect(() => {
    coordinatorData();
  }, [selectedCoordinator]);
  useEffect(() => {
    dashboardData();

    pastTimelyFiling();
    timeSheetCaregiversMost();
    caregiversIncomplete();
  }, []);
  useEffect(() => {
    editRequestData();
  }, [data?.DisableEditRequestFlag?.DisableEditRequestFlag]);

  const handleCoordinatorChange = (event) => {
    console.log(event.target.value);
    setSelectedCoordinator(event.target.value);
  };

  return (
    <>
      <UseTitle formattedTitle="Dashboard | Timesheet Management" />
      <div className="main-content">
        <div className="page-content">
          {loading?.TimeSheetMgmtDashboard ? (
            <div className="relative h-[90vh]">
              <Loader />
            </div>
          ) : (
            <div className="container-fluid">
              <div className="mt-3">
                <div className="card-body p-0">
                  <div className="row row-cols-xxl-4 row-cols-md-3 row-cols-1 g-2">
                    <div className="col">
                      <Link
                        to={`/admin/timesheet-management/digital-timesheet-system?IsPushHHAFlag=1&ShowStoreTimesheet=true`}
                      >
                        <div className="card card-animate bg-info-new card-height-100">
                          <div className="card-body d-flex flex-column">
                            <div className="d-flex align-items-center">
                              <div className="flex-grow-1 overflow-hidden">
                                <h4 className="fw-medium text-white text-truncate mb-0">
                                  Total Timesheets
                                </h4>
                              </div>
                            </div>
                            <div className="d-flex items-center justify-content-between mt-auto ">
                              <div>
                                <h4 className="fs-22 fw-semibold ff-secondary text-white ">
                                  <span data-target>
                                    {data?.TotalTimesheets}
                                  </span>
                                </h4>
                              </div>
                              <div className="avatar-sm flex-shrink-0">
                                <span className="avatar-title bg-white  rounded fs-3">
                                  <i className="bx bx-add-to-queue text-dark" />
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* end card body */}
                        </div>
                      </Link>
                    </div>
                    <div className="col">
                      {/* <Link
                        to={`/admin/timesheet-management/digital-timesheet-system?${last7Days}`}
                      > */}
                      <div className="card card-animate bg-success-new card-height-100">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white mb-0">
                                Last 7 Days
                              </h4>
                            </div>
                          </div>

                          <div className="d-flex mb-2 mt-3">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Sent
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last7DaysTimesheets?.[0]?.sent}
                              </p>
                            </div>
                          </div>

                          {/* end */}

                          <div className="d-flex mb-2">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Received
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last7DaysTimesheets?.[0]?.Received}
                              </p>
                            </div>
                          </div>

                          {/* end */}

                          <div className="d-flex">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Completed
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last7DaysTimesheets?.[0]?.Completed}
                              </p>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                    <div className="col">
                      <div className="card card-animate card-height-100 bg-warning-new">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white mb-0">
                                Last 30 Days
                              </h4>
                            </div>
                          </div>

                          <div className="d-flex mb-2 mt-3">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Sent
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last30DaysTimesheets?.[0]?.sent}
                              </p>
                            </div>
                          </div>

                          {/* end */}

                          <div className="d-flex mb-2">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Received
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last30DaysTimesheets?.[0]?.Received}
                              </p>
                            </div>
                          </div>

                          {/* end */}

                          <div className="d-flex">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Completed
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last30DaysTimesheets?.[0]?.Completed}
                              </p>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                    <div className="col-lg-3">
                      <div className="card card-animate bg-primary-new card-height-100">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white mb-0">
                                Last 90 Days
                              </h4>
                            </div>
                          </div>

                          <div className="d-flex mb-2 mt-3">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Sent
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last90DaysTimesheets?.[0]?.sent}
                              </p>
                            </div>
                          </div>

                          {/* end */}

                          <div className="d-flex mb-2">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Received
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last90DaysTimesheets?.[0]?.Received}
                              </p>
                            </div>
                          </div>

                          {/* end */}

                          <div className="d-flex">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Completed
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">
                                {data?.Last90DaysTimesheets?.[0]?.Completed}
                              </p>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col">
                    <div className="h-100">
                      {/*end row*/}
                      {/* end row*/}
                      <div className="row">
                        <div className="col-xl-12">
                          <div className>{/* end card body */}</div>
                          {/* end card */}
                        </div>
                        {/* end col */}
                      </div>
                      <div className="row">
                        <TimesheetManagementChart
                          data={coordinatorsChart}
                          coordinators={coordinators}
                          handleCoordinatorChange={handleCoordinatorChange}
                          loading={loading}
                          getCoordinateData={getCoordinateData}
                        />
                        <DisciplineChartComponent
                          data={disciplineChart}
                          loading={loading}
                        />
                        <TimesheetMostSubmission
                          mostCaregiver={mostCaregiver}
                          loading={loading}
                          timeSheetCaregiversMost={timeSheetCaregiversMost}
                        />
                        <TimesheetVisitsPastTimelyFiling
                          pastVisits={pastVisits}
                          loading={loading}
                          pastTimelyFiling={pastTimelyFiling}
                        />

                        <CaregiverIncompleteTimesheet
                          incompleteCaregiver={incompleteCaregiver}
                          loading={loading}
                          caregiversIncomplete={caregiversIncomplete}
                        />
                        {data &&
                          data?.DisableEditRequestFlag
                            ?.DisableEditRequestFlag && (
                            <TimesheetEditRequests
                              data={editReqData}
                              loading={loading}
                              editRequestData={editRequestData}
                            />
                          )}
                      </div>
                    </div>
                    {/* end col */}
                  </div>
                </div>
                <div className="row">
                  <div className="col-xl-12"></div>
                </div>
                {/* container-fluid */}
              </div>
            </div>
          )}
          {/* End Page-content */}
        </div>
        {/* end main content*/}
      </div>
    </>
  );
}
