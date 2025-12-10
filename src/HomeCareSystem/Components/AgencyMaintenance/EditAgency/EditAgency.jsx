import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import AgencyMaintain from "./AgencyMaintain/AgencyMaintain";
import Loader from "../../../../Utility/Loader/Loader";
import EditAgencyForm from "./EditAgencyForm/EditAgencyForm";
import { useDispatch, useSelector } from "react-redux";
import { agencyGetById } from "../../../../Redux/Thunks/EditAgencyThunks/EditAgencyThunk";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import { generateId } from "../../../../Utility/GenerateId/GenerateId";

export default function EditAgency() {
  const { id } = useParams();
  const location = useLocation();
  const dispatch = useDispatch();
  const prevPath = location.state?.previousPath;
  const [updateAgency, setUpdateAgency] = useState({});
  const { loading } = useSelector((state) => state.agency);

  const getAgencyId = async () => {
    try {
      const response = await dispatch(agencyGetById(id)).unwrap();
      setUpdateAgency({
        ...response,
        Offices:
          response?.Offices?.length > 0
            ? response.Offices.map((office) => ({
                ...office,
                id: generateId(),
              }))
            : [],
      });
    } catch (error) {
      console.error("Error fetching agency:", error);
    }
  };

  useEffect(() => {
    getAgencyId();
  }, [id]);

  return (
    <>
      {updateAgency?.FirstName && updateAgency?.LastName && (
        <UseTitle
          formattedTitle={`Edit ${updateAgency?.FirstName} ${updateAgency?.LastName} Agency`}
        />
      )}
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-2">
              <div className="col-auto">
                <h3 className="text-[1.2671875rem] text-[#495057] font-[500]"></h3>
              </div>
              <div className="col-auto flex gap-1 ms-auto">
                <Link
                  className="ft-13 btn btn-danger btn-danger-new btn-padding"
                  to={prevPath || "/agency/maintenance"}
                >
                  Back to Maintenance
                </Link>
              </div>
            </div>
            <div
              className={`${
                loading[`agencyGetById-${id}`] ? "h-[500px]" : ""
              } mt-3 relative add-agency-outer`}
            >
              <div
                className="tab-content bg-white addAgencyTabContent p-3"
                id="myTabContent"
              >
                {loading[`agencyGetById-${id}`] ? (
                  <Loader />
                ) : (
                  <>
                    <div
                      className="tab-pane fade show active"
                      id="agency-tab-pane"
                      role="tabpanel"
                      aria-labelledby="agency-tab"
                      tabIndex={0}
                    >
                      <h3 className="mt-2 ft-w600 heading-api-title text-dark ft-18">
                        Agency Details
                      </h3>
                      <EditAgencyForm
                        id={id}
                        updateAgency={updateAgency}
                        setUpdateAgency={setUpdateAgency}
                        generateId={generateId}
                        getAgencyId={getAgencyId}
                      />
                      <hr />
                    </div>
                    <AgencyMaintain agencyData={updateAgency} />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
