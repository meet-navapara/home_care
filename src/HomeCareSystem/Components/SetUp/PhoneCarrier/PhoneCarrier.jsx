import React, { useEffect, useState } from "react";

import Loader from "../../../../Utility/Loader/Loader";
import PhoneCarrierList from "./PhoneCarrierList/PhoneCarrierList";
import AddPhoneCarrierForm from "./AddPhoneCarrierForm/AddPhoneCarrierForm";
import EditPhoneCarrier from "./EditPhoneCarrier/EditPhoneCarrier";
import SetPhoneCarrier from "./SetPhoneCarrier/SetPhoneCarrier";
import { useSearchParams } from "react-router-dom";
import Pagination from "../../../../Utility/Pagination/Pagination";
import DeletePhoneCarrier from "./DeletePhoneCarrier/DeletePhoneCarrier";
import { useDispatch, useSelector } from "react-redux";
import {
  getPhoneCarrierById,
  phoneCarriers,
} from "../../../../Redux/Thunks/SetupThunks/PhoneCarrierThunks";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function PhoneCarrier() {
  const dispatch = useDispatch();

  let { loading, phoneCarrier, selectedPhoneCarrier } = useSelector(
    (state) => state.phoneCarriers
  );

  const [searchParams, setSearchParams] = useSearchParams(); // Hook to manage URL params

  const [listingFilter, setListingFilter] = useState({
    Page: 1,
  });

  const phoneCarrierListing = async () => {
    let params = {
      Page: listingFilter?.Page,
    };

    // PhoneCarrierAPI
    dispatch(phoneCarriers(params)).unwrap();
  };

  useEffect(() => {
    phoneCarrierListing();
  }, [listingFilter.Page]);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > phoneCarrier?.totalPages) return; // Prevent invalid pages

    setListingFilter((prevFilter) => {
      const updatedFilters = { ...prevFilter, Page: newPage };

      setSearchParams(updatedFilters); // Update URL with new page number
      return updatedFilters;
    });

    agencyListing(); // Fetch results for the new page
  };

  // const totalPages = Math.ceil(total / 25); // Calculate total pages

  // Edit Phone Carrier

  const [updatePhoneCarrier, setUpdatePhoneCarrier] = useState({
    CarrierName: "",
    EndpointUrl: "",
    Key: "",
    Secret: "",
  });
  const [phoneCarrierId, setPhoneCarrierId] = useState("");

  const getPhoneCarrierId = async (id) => {
    dispatch(getPhoneCarrierById(id));
  };

  // Update State When Redux State Changes
  useEffect(() => {
    if (selectedPhoneCarrier) {
      setPhoneCarrierId(selectedPhoneCarrier?.Id);
      const { Id, ...updatedData } = selectedPhoneCarrier;

      setUpdatePhoneCarrier(updatedData);
    }
  }, [selectedPhoneCarrier]);

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdatePhoneCarrier((prevFilter) => ({
      ...prevFilter,
      [name]: value,
    }));
  };

  const [modalId, setModalId] = useState("");
  const [modalData, setModalData] = useState({});
  const OpenModal = (modelID, data) => {
    setModalId(modelID);
    setModalData(data);
  };

  return (
    <div>
      <UseTitle formattedTitle="Phone Carrier" />
      {/* ============================================================== */}
      {/* Start right Content here */}
      {/* ============================================================== */}
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <AddPhoneCarrierForm phoneCarrierListing={phoneCarrierListing} />
            <div className="row">
              <div className="col-12">
                <div className="card mb-3">
                  <div className="card-body mt-10">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th width="4%" className="p-2">
                              ID
                            </th>
                            <th width="20%" className="p-2">
                              Carrier
                            </th>
                            <th className="p-2">Endpoint URL</th>
                            <th width="8%">Action</th>
                          </tr>
                        </thead>
                        <tbody
                          className={`relative ${
                            loading["phoneCarriers"] ? "h-[300px]" : ""
                          }`}
                        >
                          {loading["phoneCarriers"] ? (
                            <Loader />
                          ) : (
                            <PhoneCarrierList
                              phoneCarrierListing={phoneCarrierListing}
                              PhoneCarrierData={phoneCarrier?.data}
                              getPhoneCarrierId={getPhoneCarrierId}
                              OpenModal={OpenModal}
                            />
                          )}
                        </tbody>
                      </table>
                    </div>
                    <Pagination
                      handlePageChange={handlePageChange}
                      listingData={phoneCarrier?.data}
                      listingFilter={listingFilter}
                      totalResults={phoneCarrier?.total}
                      totalPages={phoneCarrier?.totalPages}
                      currentPage={phoneCarrier?.currentPage}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <EditPhoneCarrier
          updatePhoneCarrier={updatePhoneCarrier}
          phoneCarrierId={phoneCarrierId}
          phoneCarrierListing={phoneCarrierListing}
        />

        <SetPhoneCarrier
          phoneCarrierId={phoneCarrierId}
          updatePhoneCarrier={updatePhoneCarrier}
          phoneCarrierListing={phoneCarrierListing}
          handleUpdateChange={handleUpdateChange}
        />

        <DeletePhoneCarrier
          id={modalId}
          data={modalData}
          phoneCarrierListing={phoneCarrierListing}
        />
        {/* container-fluid */}
      </div>
      {/* End Page-content */}
    </div>
  );
}
