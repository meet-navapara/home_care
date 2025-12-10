import { useEffect } from "react";
import { TSBarChart } from "../../../../Chart/TicketSystemChart/TicketSystemChart";
import TicketMetrics from "../TicketMetrics";
import { useDispatch, useSelector } from "react-redux";
import {
  Dashboard_AR,
  Dashboard_CU,
  TicketsOverviewChartData,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import AwaitingResolution from "./AwaitingResolution";
import CategoryAndUser from "./CategoryAndUser";
import { use } from "react";


const TicketSystem = () => {
  const dispatch = useDispatch();

  const AwaitingResolutionData = useSelector(
    (state) => state?.ticketing?.awaitingResolution_data
  );
  const CategoryUserData = useSelector(
    (state) => state?.ticketing?.categoryUser_data
  );

  const permissions = useSelector((state) => state?.auth?.user_permission);
  

  const data = useSelector((state) => state?.ticketing?.ticket_overview_chart);

  const loading = useSelector((state) => state?.ticketing?.loading);

  useEffect(() => {
    dispatch(Dashboard_AR());
  }, [dispatch]);

  useEffect(() => {
    dispatch(Dashboard_CU());
  }, [dispatch]);
  const TicketingOverviewChart = () => {
    dispatch(TicketsOverviewChartData());
  };

  useEffect(() => {
    TicketingOverviewChart();
  }, []);

  return (
    <>
      <UseTitle formattedTitle="Dashboard | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid mt-0">
            <div>
              <div className="row ">
                <div className="col">
                  <div className="h-100">
                    <TicketMetrics permissions={permissions} />
                    <div className="row">
                      <div className="col-xl-6">
                        <div className="card card-height-100 brdr-radius card-animate">
                          <div className="card-header  card-header-title ">
                            <h4 className="mb-0 text-theme-red fw-600">
                              Ticket Overview
                            </h4>
                          </div>
                          <div className="card-body">
                            <TSBarChart data={data} loading={loading} />
                          </div>
                        </div>
                      </div>
                      <AwaitingResolution
                        AwaitingResolutionData={AwaitingResolutionData}
                        loading={loading}
                        permissions={permissions}
                      />
                      <CategoryAndUser
                        CategoryUserData={CategoryUserData}
                        loading={loading}
                        permissions={permissions}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TicketSystem;
