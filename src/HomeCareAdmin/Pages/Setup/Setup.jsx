import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import UseTitle from "../../../Utility/UseTitle/UseTitle";
import { useDispatch, useSelector } from "react-redux";
import { SetUpFormList } from "../../../Redux/Thunks/Admin/SetUpThunks";
import NoDataFound from "../../../Utility/NoDataFound/NoDataFound";

export default function Setup() {
  const dispatch = useDispatch();
  const location = useLocation();

  const listData = useSelector((state) => state?.setup?.setup_form_list);
  const loading = useSelector((state) => state?.setup?.loading?.SetUpFormList);
  const fetchData = () => {
    dispatch(SetUpFormList());
  };

  useEffect(() => {
    fetchData();
  }, []);



  return (
    <>
      <UseTitle formattedTitle="Setup" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          <div className="container-fluid">
            <div className="card mb-3 mt-3">
              <div
                className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
                id="accordionFlushExample"
              >
                <div className="accordion-item">
                  <div className="accordion-header" id="flush-heading1">
                    <button
                      className="accordion-button collapsed pading-filter-heading border p-2"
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
                    className="accordion-collapse visible collapse"
                    aria-labelledby="flush-heading2"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body digital-card-row">
                      <div className="row gy-1">
                        <div className="col-xl-3 col-sm-6 mb-2">
                          <label className="mb-0" htmlFor="category">
                            Form Name
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                            placeholder=""
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">Status</label>
                          <br />
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Active</option>
                            <option value="1">In-Active</option>
                          </select>
                        </div>
                        <div className="col-xl-auto flex items-center col-sm-6">
                          <div className="pt-lg-mn-18">
                            <button
                              type="submit"
                              className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                            >
                              Filter
                            </button>
                            <button
                              type="submit"
                              className="btn btn-sm btn-danger btn-danger-new fs-13"
                            >
                              Reset
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="d-block justify-content-between align-items-center mb-6">
              <div className="mt-sm-0 mt-3 align-items-center text-end">
                <Link
                  className="btn btn-success btn-success-new ft-13 text-white btn-padding"
                  to="/admin/setup/add-form"
                >
                  <i className="ri-add-line label-icon align-middle" /> Add Form
                </Link>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>Name</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th className="text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {listData?.data?.length > 0 ? (
                            listData?.data?.map((form, index) => (
                              <tr key={index + 1}>
                                <td>{form.FormName}</td>
                                <td>{form.Description}</td>
                                <td className="ps-2">
                                  <span
                                    className={`badge ${
                                      form.status === "Active"
                                        ? "bg-success"
                                        : "bg-danger"
                                    } fs-12 fw-normal`}
                                  >
                                    {form.status}
                                  </span>
                                </td>
                                <td className="sm-btn text-end pe-2">
                                  <button
                                    type="button"
                                    className="btn btn-primary btn-primary-new btn-sm me-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#"
                                  >
                                    <a href="#;" data-tooltip="Edit">
                                      <i className="ri-pencil-line label-icon align-middle" />
                                    </a>
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-danger-new btn-sm"
                                  >
                                    <a data-tooltip="Delete">
                                      <i className="ri-delete-bin-6-line label-icon align-middle" />
                                    </a>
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
            {/* <Pagination
                        handlePageChange={handlePageChange}
                        listingData={tickets?.data}
                        totalResults={tickets?.total}
                        totalPages={tickets?.totalPages}
                        currentPage={tickets?.currentPage}
                      /> */}
          </div>
        </div>
      </div>
    </>
  );
}
