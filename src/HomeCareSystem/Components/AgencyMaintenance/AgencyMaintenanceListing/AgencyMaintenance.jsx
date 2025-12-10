import React, { useEffect, useState } from "react";
import { RiAddLine } from "react-icons/ri";
import { useNavigate, useSearchParams } from "react-router-dom";

import AgencyListing from "./AgencyListing";
import AgencyFilter from "./AgencyFilter";

import Loader from "../../../../Utility/Loader/Loader";
import Pagination from "../../../../Utility/Pagination/Pagination";

import DeleteAgency from "./DeleteAgency";
import SendMailChangePass from "./SendMailChangePass";
import { useDispatch, useSelector } from "react-redux";
import { fetchAgencies } from "../../../../Redux/Thunks/AgencyThunks/AgencyThunks";
import { ForgetPasswordById } from "../../../../Redux/Thunks/AuthThunks";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import bootstrapBundleMin from "bootstrap/dist/js/bootstrap.bundle.min";

export default function AgencyMaintenance() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [listingCheck, setListingCheck] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams(); // Hook to manage URL params

  // Redux se agency state ko fetch karein
  const { agencies, loading } = useSelector((state) => state.agency);

  const [listingFilter, setListingFilter] = useState({
    OrgName: searchParams.get("OrgName") || "",
    ContactName: searchParams.get("ContactName") || "",
    Email: searchParams.get("Email") || "",
    Phone: searchParams.get("Phone") || "",
    Page: Number(searchParams.get("Page")) || 1,
  });

  const agencyListing = async (data) => {
    let params = {
      OrgName: data?.OrgName?.trim(),
      ContactName: data?.ContactName?.trim(),
      Email: data?.Email?.trim(),
      Phone: data?.Phone?.trim(),
      Page:
        data?.OrgName || data?.ContactName || data?.Email || data?.Phone
          ? 1
          : data?.Page,
    };

    dispatch(fetchAgencies(params));
  };

  useEffect(() => {
    const params = {
      OrgName: searchParams.get("OrgName") || "",
      ContactName: searchParams.get("ContactName") || "",
      Email: searchParams.get("Email") || "",
      Phone: searchParams.get("Phone") || "",
      Page: Number(searchParams.get("Page")) || 1,
    };
    agencyListing(params);
  }, []);

  // Handle reset action to reset all filters to initial state
  const handleFilterReset = () => {
    const resetFilter = {
      OrgName: "",
      ContactName: "",
      Email: "",
      Phone: "",
      Page: 1,
    };

    setListingFilter(resetFilter);
    setSearchParams({});
    agencyListing(resetFilter);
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
      agencyListing(updatedParams);
      // Return the updated params object
      return updatedParams;
    });
  };

  // Handle input changes for filter fields
  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setListingFilter((prevFilter) => {
      const updatedFilters = {
        ...prevFilter,
        [name]: value,
        Page: 1, // Reset to first page when filtering
      };

      return updatedFilters;
    });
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
      const modalElement = document.getElementById(`deleteAgency${modalId}`);
      if (modalElement) {
        const modalInstance = new bootstrapBundleMin.Modal(modalElement);
        modalInstance.show();
      }
    }
  }, [modalId]);

  const [CPmodalId, setCPModalId] = useState("");

  const CPOpenModal = (id) => {
    setCPModalId(id);
  };

  // Bootstrap modal ko manually trigger karein jab modalId update ho jaye
  useEffect(() => {
    if (CPmodalId) {
      const modalElement = document.getElementById(
        `sendmail-agency${CPmodalId}`
      );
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
      <UseTitle formattedTitle="Agency Maintenance" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-[20px]">
              <div className="row">
                <div className="col-12">
                  <div className="card mb-3">
                    <div className="card-body p-0">
                      <div
                        className="accordion accordion-flush border p-0 filter-block-list"
                        id="accordionFlushExample"
                      >
                        <div className="accordion-item">
                          <h2 className="accordion-header">
                            <button
                              className={`accordion-button ${
                                searchParams.has("OrgName") ? "" : "collapsed"
                              }  pading-filter-heading`}
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#flush-collapseOne"
                              aria-expanded="true"
                              aria-controls="flush-collapseOne"
                            >
                              <h5 className="mb-0">Filter</h5>
                            </button>
                          </h2>

                          <div
                            id="flush-collapseOne"
                            className={`accordion-collapse collapse visible ${
                              searchParams.has("OrgName") ? "show" : ""
                            } `}
                            data-bs-parent="#accordionFlushExample"
                          >
                            <div className="accordion-body">
                              <AgencyFilter
                                handleFilterChange={handleFilterChange}
                                listingFilter={listingFilter}
                                handleFilterReset={handleFilterReset}
                                agencyListing={agencyListing}
                                setSearchParams={setSearchParams}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* search filter end */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="row gy-0 mb-3">
                <div className="col-xxl-12 col-md-12">
                  <div className="text-end">
                    <button
                      type="button"
                      className="ft-13 btn btn-success inline-flex items-center btn-success-new shadow btn-padding  btn-xs text-white"
                      onClick={() =>
                        navigate("/agency/add", {
                          state: {
                            previousPath:
                              location.pathname + location?.search || "",
                          },
                        })
                      }
                    >
                      <RiAddLine className="inline-block" />
                      Add Agency
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-[10px] p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>Agency Name</th>
                            <th>Contact Name </th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th className="w-155 text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody
                          className={`relative ${
                            loading[`fetchAgencies`] ? "h-[300px]" : ""
                          }`}
                        >
                          {loading[`fetchAgencies`] ? (
                            <Loader />
                          ) : (
                            <AgencyListing
                              agencyData={agencies?.data}
                              OpenModal={OpenModal}
                              CPOpenModal={CPOpenModal}
                            />
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* container-fluid */}
            <Pagination
              handlePageChange={handlePageChange}
              listingData={agencies?.data}
              listingFilter={listingFilter}
              totalResults={agencies?.total}
              totalPages={agencies?.totalPages}
              currentPage={agencies?.currentPage}
            />
          </div>
        </div>
      </div>
      <SendMailChangePass id={CPmodalId} />
      <DeleteAgency
        id={modalId}
        data={modalData}
        agencyListing={agencyListing}
      />
      {/* end main content*/}
    </div>
  );
}
