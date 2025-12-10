import React, { useCallback, useEffect, useState } from "react";

import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

import AgencyUserFilter from "./AgencyUserListing/AgencyUserFilter";
import Loader from "../../../../Utility/Loader/Loader";
import AgencyUserListing from "./AgencyUserListing/AgencyUserListing";

import Pagination from "../../../../Utility/Pagination/Pagination";

import DeleteAgencyUser from "./AgencyUserListing/DeleteAgencyUser";
import { agencyUserData } from "../../../../Redux/Thunks/AgencyUserThunk/AgencyUserThunk";
import { useDispatch, useSelector } from "react-redux";
import SendMailChangePass from "./AgencyUserListing/SendMailChangePass";
import { ForgetPasswordById } from "../../../../Redux/Thunks/AuthThunks";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import bootstrapBundleMin from "bootstrap/dist/js/bootstrap.bundle.min";

export default function AgencyUser() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  // Redux se agency User state ko fetch karein

  const { agencyUser, loading } = useSelector((state) => state.agencyUser);
  const { id } = useParams();
  const orgId = useSelector((state) => state?.auth?.profile?.OrgId);
  const locate = useLocation();
  let prevPath = locate.state?.previousPath;
  const [searchParams, setSearchParams] = useSearchParams();

  const [listingFilter, setListingFilter] = useState({
    AgencyId: searchParams.get("AgencyId") || id,
    FirstName: searchParams.get("FirstName") || "",
    LastName: searchParams.get("LastName") || "",
    Email: searchParams.get("Email") || "",
    Status: searchParams.get("Status") || "",
    Page: parseInt(searchParams.get("Page")) || 1,
  });

  const agencyUserListing = useCallback(
    async (data) => {
      try {
        let params = {
          AgencyId:
            location?.pathname === "/admin/user-maintenance" ? orgId : id,
          FirstName: data?.FirstName?.trim(),
          LastName: data?.LastName?.trim(),
          Email: data?.Email?.trim(),

          Status: data?.Status?.trim(),
          Page:
            data?.FirstName ||
            data?.LastName ||
            data?.Email ||
            data?.Status ||
            data?.Role
              ? 1
              : data?.Page,
        };
        if (orgId || id) dispatch(agencyUserData(params)).unwrap();
      } catch (error) {
        if (error?.message == "Invalid or expired token") {
          navigate("/login", {
            state: { from: location }, // 👈 store where they came from
          });
          localStorage.removeItem("authToken");
        }
      }
    },
    [dispatch, id, orgId, location.pathname, navigate]
  );

  useEffect(() => {
    const params = {
      AgencyId: searchParams.get("AgencyId") || id,
      FirstName: searchParams.get("FirstName") || "",
      LastName: searchParams.get("LastName") || "",
      Email: searchParams.get("Email") || "",
      Status: searchParams.get("Status") || "",
      Page: parseInt(searchParams.get("Page")) || 1,
    };
    agencyUserListing(params);
  }, [orgId]);

  // Handle reset action to reset all filters to initial state
  const handleFilterReset = () => {
    const resetFilter = {
      AgencyId: id,
      FirstName: "",
      LastName: "",
      Email: "",

      Status: "",
      Page: 1,
    };
    setListingFilter(resetFilter); // Reset the filter state
    setSearchParams({});
    agencyUserListing(resetFilter);
  };

  // Handle page change (when user clicks next or previous page)
  const handlePageChange = (newPage) => {
    setListingFilter((prevFilter) => {
      const updatedFilters = { ...prevFilter, Page: newPage };

      return updatedFilters;
    });

    setSearchParams((prevParams) => {
      // Create a copy of the current search params
      const updatedParams = new URLSearchParams(prevParams);
      if (listingFilter["Page"]) {
        updatedParams.set("Page", newPage); // Add or update the parameter
      }
      agencyUserListing(updatedParams);
      // Return the updated params object
      return updatedParams;
    });
  };

  // Handle input changes for filter fields
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setListingFilter((prevFilter) => ({
      ...prevFilter,
      [name]: value, // Dynamically update the state for the corresponding field
    }));
  };

  const [modalId, setModalId] = useState("");
  const [modalData, setModalData] = useState({});
  const OpenModal = (modelID, data) => {
    setModalId(modelID);
    setModalData(data);
  };

  // Bootstrap modal ko manually trigger karein jab modalId update ho jaye
  useEffect(() => {
    if (modalId) {
      const modalElement = document.getElementById(
        `deleteAgencyUser${modalId}`
      );
      if (modalElement) {
        const modalInstance = new bootstrapBundleMin.Modal(modalElement);
        modalInstance.show();
      }
    }
  }, [modalId]);

  const [CPmodalId, setCPmodalId] = useState("");

  const CPOpenModal = (id) => {
    setCPmodalId(id);
  };

  // Bootstrap modal ko manually trigger karein jab modalId update ho jaye
  useEffect(() => {
    if (CPmodalId) {
      const modalElement = document.getElementById(`sendmail${CPmodalId}`);
      if (modalElement) {
        const modalInstance = new bootstrapBundleMin.Modal(modalElement);
        modalInstance.show();
      }
    }
  }, [CPmodalId]);



  return (
    <div>
      {/* ============================================================== */}
      {/* Start right Content here */}
      {/* ============================================================== */}
      <UseTitle formattedTitle="Agency Users" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="card mt-3 mb-2">
              <div
                className="card-body accordion accordion-flush p-0 filter-block-list"
                id="accordionFlushExample"
              >
                <div className="accordion-item">
                  <div className="accordion-header" id="flush-heading1">
                    <button
                      className={`accordion-button ${
                        searchParams.has("FirstName") ? "" : "collapsed"
                      } pading-filter-heading`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapse1"
                      aria-expanded="false"
                      aria-controls="flush-collapse1"
                    >
                      <h5 className="mb-0">Filter</h5>
                    </button>
                  </div>
                  <div
                    id="flush-collapse1"
                    className={`accordion-collapse collapse visible ${
                      searchParams.has("FirstName") ? "show" : ""
                    }`}
                    aria-labelledby="flush-heading2"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      <AgencyUserFilter
                        handleFilterChange={handleFilterChange}
                        listingFilter={listingFilter}
                        handleFilterReset={handleFilterReset}
                        agencyUserListing={agencyUserListing}
                        setSearchParams={setSearchParams}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row gy-0 mb-2">
              <div className="col-xxl-12 col-md-12">
                <div className="text-end flex gap-2 justify-end">
                  {location.pathname.split("/")[1] == "admin" ? (
                    ""
                  ) : (
                    <Link
                      className="ft-13 btn btn-danger btn-danger-new btn-padding"
                      to={prevPath || "/agency/maintenance"}
                    >
                      Back to Maintenance
                    </Link>
                  )}
                  <button
                    type="button"
                    className="btn btn-success btn-success-new text-white ft-13 btn-padding"
                    onClick={() => {
                      location.pathname.split("/")[1] == "admin"
                        ? navigate("/admin/user-maintenance/add", {
                            state: {
                              previousPath:
                                location.pathname + location?.search || "",
                            },
                          })
                        : navigate(`/agency/add-user/${id}`, {
                            state: {
                              previousPath:
                                location.pathname + location?.search || "",
                            },
                          });
                    }}
                  >
                    <i className="ri-add-line" /> Add User
                  </button>
                </div>
              </div>
            </div>
            <div>
              <div className="col-xl-12">
                <div className="card">
                  <div className="card-body p-2">
                    <div className="live-preview">
                      <div className="table-responsive">
                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                          <thead className="table-light">
                            <tr>
                              <th className="text-start" scope="col">
                                First Name
                              </th>
                              <th className="text-start" scope="col">
                                Last Name
                              </th>
                              <th className="text-start" scope="col">
                                Email
                              </th>

                              <th className="text-start" scope="col">
                                Status
                              </th>
                              <th className="w-130 text-center">Action</th>
                            </tr>
                          </thead>
                          <tbody
                            className={`relative ${
                              loading[`agency_user-${orgId || id}`]
                                ? "h-[300px]"
                                : ""
                            }`}
                          >
                       
                            {loading[`agency_user-${orgId || id}`] ? (
                              <Loader />
                            ) : (
                              <AgencyUserListing
                                AgencyUserData={agencyUser?.data}
                                OpenModal={OpenModal}
                                CPOpenModal={CPOpenModal}
                              />
                            )}
                          </tbody>
                        </table>
                      </div>
                      <div className="align-items-center mt-2 row text-center text-sm-start"></div>
                    </div>
                  </div>
                  {/* end card-body */}
                </div>
                {/* end card */}
              </div>
              {/* end chat-wrapper */}
            </div>
            <Pagination
              handlePageChange={handlePageChange}
              listingData={agencyUser?.data}
              listingFilter={listingFilter}
              totalResults={agencyUser?.total}
              totalPages={agencyUser?.totalPages}
              currentPage={agencyUser?.currentPage}
            />
            {/* end col */}
          </div>
        </div>
        <SendMailChangePass  id={CPmodalId} />
        <DeleteAgencyUser
          id={modalId}
          data={modalData}
          agencyUserListing={agencyUserListing}
        />
        {/* container-fluid */}
      </div>
    </div>
  );
}
