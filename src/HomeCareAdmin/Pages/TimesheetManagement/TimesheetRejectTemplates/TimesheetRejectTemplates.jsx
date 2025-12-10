import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import TimesheetRejectTemplatesFilter from "./TimesheetRejectTemplatesFilter";
import { useSearchParams } from "react-router-dom";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import {
  AddRejectTimesheetTemplates,
  DeleteRejectTimesheetTemplates,
  GetByIdRejectTimesheetTemplates,
  GetRejectTimesheetTemplates,
  UpdateRejectTimesheetTemplates,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../../Utility/Loader/Loader";
import Pagination from "../../../../Utility/Pagination/Pagination";
import ReusableButton from "../../../../Utility/GloballyButton/ReusableButton";

export default function TimesheetRejectTemplates() {
  const [editId, setEditId] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const data = useSelector(
    (state) => state?.timesheet?.reject_timesheet_templates
  );

  const loading = useSelector(
    (state) => state?.timesheet?.loading?.GetRejectTimesheetTemplates
  );
  const getByIdLoading = useSelector(
    (state) => state?.timesheet?.loading?.GetByIdRejectTimesheetTemplates
  );

  const btnLoader = useSelector(
    (state) =>
      state?.apiStatus?.loading?.add_note_template ||
      state?.apiStatus?.loading?.update_note_template ||
      state?.apiStatus?.loading?.delete_note_template
  );

  const [listingFilter, setListingFilter] = useState({
    TemplateTitle: searchParams.get("TemplateTitle") || "",
    StatusFlag: searchParams.get("StatusFlag") || "",
    Page: parseInt(searchParams.get("Page")) || 1,
  });

  // Yup validation schema for Add/Edit form
  const schema = yup.object().shape({
    TemplateTitle: yup.string().required("Template Name is required"),

    TemplateContent: yup.string().required("Template Content is required"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const fetchTemplates = async (data) => {
    await dispatch(GetRejectTimesheetTemplates(data)).unwrap();
  };

  useEffect(() => {
    fetchTemplates(listingFilter);
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setListingFilter((prevFilter) => ({
      ...prevFilter,
      [name]: value, // Dynamically update the state for the corresponding field
    }));
  };

  const handleFilterReset = () => {
    const resetFilter = {
      TemplateTitle: "",
      StatusFlag: "",
      Page: 1,
    };
    setListingFilter(resetFilter); // Reset the filter state
    setSearchParams({});
    fetchTemplates(resetFilter);
  };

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
      fetchTemplates(updatedParams);
      // Return the updated params object
      return updatedParams;
    });
  };

  const onSubmit = async (data) => { 
    const params = {
      TemplateTitle: data.TemplateTitle,
      TemplateContent: data.TemplateContent, // Added TemplateContent here
      StatusFlag: data.StatusFlag || false,
    };
    if (editId) {
      await dispatch(
        UpdateRejectTimesheetTemplates({
          id: editId,
          data: params,
          buttonKey: "update_note_template",
        })
      ).unwrap();
    } else {
      await dispatch(
        AddRejectTimesheetTemplates({
          data: params,
          buttonKey: "add_note_template",
        })
      ).unwrap();
      reset();
    }
    fetchTemplates(listingFilter);
    document.getElementById("add-note-template-modal-close").click();

    setEditId(null);
  };

  const handleEdit = async (item) => {
    setEditId(item.Id);
    await dispatch(GetByIdRejectTimesheetTemplates(item.Id))
      .unwrap()
      .then((res) => { 
        reset(res?.data);
        setEditId(res?.data.Id);
      });
  };

  const deleteTimesheetRejectTimesheetTemplate = async (id) => {
    await dispatch(
      DeleteRejectTimesheetTemplates({ id, buttonKey: "delete_note_template" })
    ).unwrap();
    fetchTemplates(listingFilter);
    document.getElementById("delete-note-template-modal-close").click();
  };

  const handleCancel = () => {
    reset({
      TemplateTitle: "",
      TemplateContent: "", // Added TemplateContent reset
      StatusFlag: false,
    });
    setEditId(null);
  };

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <h2 className="text-xl font-semibold mt-3">
            Reject Timesheet Templates
          </h2>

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
                    <TimesheetRejectTemplatesFilter
                      handleFilterChange={handleFilterChange}
                      listingFilter={listingFilter}
                      handleFilterReset={handleFilterReset}
                      fetchTemplates={fetchTemplates}
                      setSearchParams={setSearchParams}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end items-center my-3">
            <button
              className="btn btn-success btn-success-new text-white ft-13 btn-padding"
              onClick={() => {
                reset({
                  TemplateTitle: "",
                  TemplateContent: "",
                  StatusFlag: false,
                });
                setEditId(null);
              }}
              data-tooltip="Add Template"
              data-bs-toggle="modal"
              data-bs-target="#timesheetRejectTimesheetTemplateModal"
            >
              <i className="ri-add-line"></i> Add Template
            </button>
          </div>

          {/* Template Listing */}
          <div className="col-xl-12">
            <div className="card">
              <div className="card-body p-2">
                <div className="live-preview">
                  <div className="table-responsive">
                    <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                      <thead className="table-light">
                        <tr>
                          <th className="p-2 border text-left">
                            Template Name
                          </th>

                          <th className="p-2 border text-left">Content</th>
                          <th width="15%" className="p-2 border text-left">
                            Status
                          </th>

                          <th width="15%" className="p-2 border text-center">
                            Actions
                          </th>
                        </tr>
                      </thead> 
                      <tbody
                        className={`relative ${loading ? "h-[300px]" : ""}`}
                      >
                        {loading ? (
                          <Loader />
                        ) : data?.data?.length > 0 ? (
                          data?.data?.map((item, index) => (
                            <tr key={item.id} className="hover:bg-gray-50">
                              <td className="p-2 border">
                                {item.TemplateTitle}
                              </td>

                              <td
                                className="p-2 border"
                                dangerouslySetInnerHTML={{
                                  __html: item.TemplateContent?.replace(
                                    /\n/g,
                                    "<br />"
                                  ),
                                }}
                              ></td>
                              <td className="p-2 border">
                                <div className="">
                                  {item.StatusFlag ? (
                                    <span className="btn text-[10px] rounded-pill btn-success btn-sm ">
                                      Active
                                    </span>
                                  ) : (
                                    <span className="btn text-[10px] rounded-pill btn-danger btn-sm ">
                                      InActive
                                    </span>
                                  )}
                                </div>
                              </td>

                              <td
                                width="10%"
                                className="p-2 border text-center"
                              >
                                <div className="flex justify-center gap-2">
                                  <button
                                    onClick={() => handleEdit(item)}
                                    data-tooltip="Edit"
                                    data-bs-toggle="modal"
                                    data-bs-target="#timesheetRejectTimesheetTemplateModal"
                                    className="btn btn-primary btn-primary-new  btn-sm"
                                  >
                                    <i className="ri-pencil-line"></i>
                                  </button>
                                  <button
                                    data-bs-toggle="modal"
                                    data-tooltip="Delete"
                                    onClick={() => setEditId(item.Id)}
                                    data-bs-target={`#deleteTimesheetRejectTimesheetTemplate`}
                                    className="btn btn-danger btn-danger-new  btn-sm "
                                  >
                                    <i className="ri-delete-bin-line"></i>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <NoDataFound
                            colSpan={6}
                            content="No Templates Found"
                          />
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
            listingData={data?.data}
            listingFilter={listingFilter}
            totalResults={data?.total}
            totalPages={data?.totalPages}
            currentPage={data?.currentPage}
          />
          {/* Bootstrap Modal */}

          <div
            className="modal fade "
            tabIndex="-1"
            role="dialog"
            id="timesheetRejectTimesheetTemplateModal"
            aria-labelledby="timesheetRejectTimesheetTemplateModalLabel"
            aria-hidden="true"
            data-bs-backdrop="static"
            data-bs-keyboard="false"
          >
            <div
              className="modal-dialog modal-dialog-centered modal-md"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-header py-2 px-3">
                  <h5 className="modal-title">
                    {editId ? "Edit Template" : "Add Template"}
                  </h5>
                  <button
                    type="button"
                    id="add-note-template-modal-close"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    disabled={btnLoader}
                    aria-label="Close"
                    onClick={handleCancel}
                  ></button>
                </div>
                <form
                  action=""
                  className="relative"
                  onSubmit={handleSubmit(onSubmit)}
                >
                  {getByIdLoading && <Loader />}
                  <div className="modal-body">
                    <div className="row g-3">
                      <div className="col-12">
                        <label className="form-label">
                          Template Name <span className="text-danger">*</span>
                        </label>
                        <input
                          {...register("TemplateTitle")}
                          className={`form-control ${
                            errors.TemplateTitle ? "is-invalid" : ""
                          }`}
                          placeholder="Enter template name"
                        />
                        {errors.TemplateTitle && (
                          <div className="invalid-feedback">
                            {errors.TemplateTitle.message}
                          </div>
                        )}
                      </div>

                      <div className="col-12">
                        <label className="form-label">
                          Template Content{" "}
                          <span className="text-danger">*</span>
                        </label>
                        <textarea
                          {...register("TemplateContent")}
                          rows="4"
                          className={`form-control ${
                            errors.TemplateContent ? "is-invalid" : ""
                          }`}
                          placeholder="Enter note content here..."
                        />
                        {errors.TemplateContent && (
                          <div className="invalid-feedback">
                            {errors.TemplateContent.message}
                          </div>
                        )}
                      </div>
                      <div className="col-12 form-check items-center gap-2 flex form-switch px-2">
                        <label
                          className="form-check-label"
                          for="flexSwitchCheckDefault"
                        >
                          Status
                        </label>
                        <input
                          className="form-check-input float-none m-0 !w-[3rem] !h-[1.5rem]"
                          type="checkbox"
                          {...register("StatusFlag")}
                          role="switch"
                          id="flexSwitchCheckDefault"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="modal-footer">
                    <ReusableButton
                      type="button"
                      className="btn btn-danger btn-danger-new btn-padding"
                      onClick={handleCancel}
                      isDisabled={btnLoader}
                      label="No"
                      data-bs-dismiss="modal"
                      icon={() => <i className="ri-close-line me-1" />}
                    />
                    <ReusableButton
                      type="submit"
                      label={editId ? "Update" : "Save"}
                      isLoading={btnLoader}
                      isDisabled={btnLoader}
                      className="btn btn-success btn-success-new btn-padding"
                      icon={() => <i className="ri-save-line me-1" />}
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Delete Modal */}

          <div
            className="modal fade "
            tabIndex="-1"
            role="dialog"
            id="deleteTimesheetRejectTimesheetTemplate"
          >
            <div
              className="modal-dialog modal-dialog-centered modal-md"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-header py-2 px-3">
                  <h5 className="modal-title">Delete Template</h5>
                  <button
                    type="button"
                    id="delete-note-template-modal-close"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={handleCancel}
                  ></button>
                </div>

                <div className="modal-body">
                  <h1 className="text-center text-[20px] my-5">
                    Are you sure you want to delete this template?
                  </h1>
                </div>

                <div className="modal-footer p-3 bg-light">
                  <ReusableButton
                    type="button"
                    className="btn btn-danger btn-danger-new btn-padding"
                    onClick={handleCancel}
                    label="No"
                    icon={() => <i className="ri-close-line me-1" />}
                  />
                  <ReusableButton
                    type="button"
                    label={"Yes"}
                    isLoading={btnLoader}
                    onClick={() =>
                      deleteTimesheetRejectTimesheetTemplate(editId)
                    }
                    isDisabled={btnLoader}
                    className="btn btn-primary btn-primary-new btn-padding"
                    icon={() => <i className="ri-check-line me-1" />}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
