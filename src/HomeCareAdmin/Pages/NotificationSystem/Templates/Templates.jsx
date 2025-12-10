import React, { useEffect, useState } from "react";
import Filter from "./Filter";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteTemplate,
  TemplateDataListing,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import AddTemplate from "./AddTemplate";
import EditTemplate from "./EditTemplate";
import bootstrapBundleMin from "bootstrap/dist/js/bootstrap.bundle.min";
import Loader from "../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import DeleteTemplate from "./DeleteTemplate";

const Templates = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [editData, setEditData] = useState(null);
  const [deleteTemplateId, setDeleteTemplateId] = useState(null);
  const [filters, setFilters] = useState({
    TemplateName: "",
    TemplateMessage: "",
    Unicode: "",
  });

  const searchParams = new URLSearchParams(location.search);

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading[`delete-template-${deleteTemplateId}`]
  );

  const listingData = useSelector(
    (state) => state?.notification?.Template_Data_Listing
  );
  const listingDataLoading = useSelector(
    (state) => state?.notification?.loading?.TemplateDataListing
  );

  const getTemplates = (filterParams = {}) => {
    const cleanedParams = {};
    Object.keys(filterParams).forEach((key) => {
      if (filterParams[key] !== "" && filterParams[key] !== undefined) {
        cleanedParams[key] = filterParams[key];
      }
    });
    const params = {
      ...cleanedParams,
      Page: searchParams.get("Page") || 1,
    };
    dispatch(TemplateDataListing(params));
  };

  useEffect(() => {
    getTemplates();
  }, [dispatch]);

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
  };

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const applyFilters = () => {
    const updatedParams = new URLSearchParams();
    updatedParams.set("Page", 1);
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value.toString().trim() !== "") {
        updatedParams.set(key, value);
      }
    });
    navigate(`?${updatedParams.toString()}`);
    getTemplates(filters);
  };

  const resetFilters = () => {
    setFilters({
      TemplateName: "",
      TemplateMessage: "",
      Unicode: "",
    });
    navigate(location.pathname);
    getTemplates();
  };

  const handleEdit = (item) => {
    setEditData(item);
  };

  const handleDelete = (id) => {
    setDeleteTemplateId(id);
    const deleteModal = new bootstrapBundleMin.Modal(
      document.getElementById("notification-template-delete")
    );
    deleteModal.show();
  };

  const confirmDelete = async () => {
    if (deleteTemplateId) {
      const buttonKey = `delete-template-${deleteTemplateId}`;
      await dispatch(deleteTemplate({ id: deleteTemplateId, buttonKey }));
      getTemplates();
      setDeleteTemplateId(null);
      // Hide the modal
      const deleteModal = bootstrapBundleMin.Modal.getInstance(
        document.getElementById("notification-template-delete")
      );
      deleteModal.hide();
    }
  };

  return (
    <>
      <UseTitle formattedTitle="Templates | Notification System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid mb-3">
            <Filter
              filters={filters}
              onFilterChange={handleFilterChange}
              onApply={applyFilters}
              onReset={resetFilters}
            />
            <div className="d-block justify-content-between align-items-center mb-1">
              <div className=" mt-sm-0 mt-3 align-items-center text-right">
                <Link
                  className="btn btn-success btn-success-new ft-13 text-white btn-padding"
                  data-bs-toggle="modal"
                  data-bs-target="#AddTemplates"
                >
                  <i className="ri-add-line label-icon align-middle" /> Add
                  Template
                </Link>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-12 mt-[10px]">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th width="13%">Name</th>
                            <th>Message</th>
                            <th width="9%">Unicode</th>
                            <th className="w-90 text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {listingDataLoading ? (
                            <tr className="relative h-[300px]">
                              <Loader />
                            </tr>
                          ) : listingData?.data?.length > 0 ? (
                            listingData?.data?.map((item, index) => (
                              <tr key={index}>
                                <td>{item.TemplatesName}</td>
                                <td>{item.TemplatesMessage}</td>
                                <td>{item.Unicode ? "Yes" : "No"}</td>
                                <td className="sm-btn text-end pe-2">
                                  <button
                                    type="button"
                                    className="btn btn-info btn-info-new btn-sm me-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#EditTemplates"
                                    onClick={() => handleEdit(item)}
                                  >
                                    <i className="ri-edit-box-line label-icon align-middle" />
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-warning btn-warning-new btn-sm"
                                    data-bs-toggle="modal"
                                    data-bs-target="#createFolderModal"
                                    onClick={() => handleDelete(item.Id)}
                                  >
                                    <i className="ri-delete-bin-6-line label-icon align-middle" />
                                  </button>
                                </td>
                              </tr>
                            ))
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
            <Pagination
              handlePageChange={handlePageChange}
              listingData={listingData?.data}
              totalResults={listingData?.total}
              totalPages={listingData?.totalPages}
              currentPage={listingData?.currentPage}
            />
          </div>
        </div>
      </div>
      <AddTemplate getTemplates={getTemplates} />
      <EditTemplate editData={editData} getTemplates={getTemplates} />
      <DeleteTemplate confirmDelete={confirmDelete} btnLoader={btnLoader} />
    </>
  );
};

export default Templates;
