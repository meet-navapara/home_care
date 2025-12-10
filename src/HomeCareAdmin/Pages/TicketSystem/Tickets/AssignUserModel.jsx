import Select from "react-select";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  assignToUserTickets,
  deleteAssignUser,
  TicketsUser,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Loader from "../../../../Utility/Loader/Loader";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useLocation, useNavigate } from "react-router-dom";
import { TicketAssignUserSchema } from "../../../../FormsValidations/Validations";

export default function AssignUserModel({ id, handleOpenAssignUserModel }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  // Selectors
  const tickets_assign_user = useSelector(
    (state) => state?.ticketing?.tickets_assign_user
  );
  const loading = useSelector(
    (state) => state?.ticketing?.loading?.TicketsAssignUser
  );
  const user = useSelector((state) => state?.ticketing?.ticketsUsers);
  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.assignButton
  );
  const errorMessage = useSelector((state) => state.apiStatus.error);
  const deleteBtnLoader = useSelector(
    (state) => state.apiStatus.loading?.deleteButton
  );

  // Only users not already assigned
  const assignedUserIds =
    tickets_assign_user?.data?.map((user) => user.Id) || [];
  const userOptions =
    user?.data
      ?.filter((u) => !assignedUserIds.includes(u.Id))
      .map((u) => ({
        value: u.Id,
        label: `${u.FirstName} ${u.LastName}`,
      })) || [];

  // RHF
  const {
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
    clearErrors,
  } = useForm({
    resolver: yupResolver(TicketAssignUserSchema),
    defaultValues: {
      AssignUser: "",
      Description: "",
    },
  });

  useEffect(() => {
    if (errorMessage) {
      Object.keys(errorMessage).forEach((key) => {
        setError(key, { type: "server", message: errorMessage[key] });
      });
    }
  }, [errorMessage]);

  const [assignUserIdToDelete, setAssignUserIdToDelete] = useState(null);

  // For cleanliness when closing modal
  const onClose = () => {
    dispatch(clearError());
    clearErrors();
    reset();
  };

  const onSubmit = async (data) => {
    const payload = {
      TicketId: id,
      AssignUser: data.AssignUser,
      Description: data.Description,
    };
    await dispatch(
      assignToUserTickets({
        id,
        data: payload,
        buttonKey: "assignButton",
      })
    )
      .unwrap()
      .then(() => {
        handleOpenAssignUserModel(id);
        reset();
        dispatch(clearError());
      })
      .catch((err) => {
        // server-side validation errors (if returned as object)
        if (typeof err === "object") {
          Object.keys(err).forEach((key) => {
            setError(key, { type: "server", message: err[key] });
          });
        }
      });
  };

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
  };

  const removeUser = async (TicketId, AssignUserId) => {
    await dispatch(
      deleteAssignUser({
        ticketId: TicketId,
        assignUserId: AssignUserId,
        buttonKey: "deleteButton",
      })
    )
      .unwrap()
      .then(() => {
        handleOpenAssignUserModel(id);
      });
  };

  // Fetch users when dropdown opens (if needed)
  const handleMenuOpen = () => {
    dispatch(TicketsUser());
  };

  return (
    <div>
      <div
        className="modal fade zoomIn chatbox-modal"
        id="assignUser"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title">Assign Ticket To User</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                onClick={onClose}
                aria-label="Close"
              />
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="modal-body p-3">
                <div className="col-lg-12">
                  <label className="form-label mb-0">Assign User</label>
                  <div className="input-group">
                    <Controller
                      control={control}
                      name="AssignUser"
                      render={({ field }) => (
                        <Select
                          id="userDropdown"
                          className={`w-full ${
                            errors.AssignUser ? "is-invalid" : ""
                          }`}
                          {...field}
                          options={userOptions}
                          onMenuOpen={handleMenuOpen}
                          isSearchable
                          isClearable
                          value={
                            userOptions?.find((u) => u.value === field.value) ||
                            null
                          }
                          onChange={(option) =>
                            field.onChange(option ? option.value : "")
                          }
                          classNamePrefix="react-select"
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              minHeight: "25px",
                              fontSize: "0.75rem",
                              height: "27px",
                              borderColor: errors.AssignUser
                                ? "#dc3545"
                                : base.borderColor,
                              boxShadow: "none",
                            }),
                          }}
                        />
                      )}
                    />
                  </div>
                  {/* Show validation error */}
                  {errors.AssignUser && (
                    <span className="text-danger small">
                      {errors.AssignUser.message}
                    </span>
                  )}
                </div>

                <div className="col-lg-12 mt-3">
                  <label htmlFor="description" className="form-label mb-0">
                    Description
                  </label>
                  <Controller
                    control={control}
                    name="Description"
                    render={({ field }) => (
                      <textarea
                        className={`form-control ${
                          errors.Description ? "is-invalid" : ""
                        }`}
                        placeholder="Enter description"
                        rows={3}
                        {...field}
                      />
                    )}
                  />
                  {errors.Description && (
                    <span className="text-danger small">
                      {errors.Description.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <div className="hstack gap-2 justify-content-end mt-1">
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new btn-padding"
                    data-bs-dismiss="modal"
                    onClick={onClose}
                  >
                    <i className="ri-close-line align-bottom" />
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary btn-primary-new btn-padding"
                    disabled={btnLoader}
                  >
                    {btnLoader ? (
                      <div className="flex items-center gap-1">
                        <span
                          className="spinner-border spinner-border-sm"
                          role="status"
                          aria-hidden="true"
                        />
                        Assigning...
                      </div>
                    ) : (
                      <>
                        <i className="ri-restart-line me-2" />
                        Assign
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* ReviewNotes:- P1- We need to add a help text in Assign user table */}
              <div className="col-xl-12 p-3 bg-[#fafafa] border-t">
                <div className="card mb-0 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive max-h-[350px] overflow-y-auto">
                      <table className="table table-bordered table-sm mb-0 main-table">
                        <thead className="bg-light">
                          <tr className="bg-green">
                            <th className="px-1 py-1 border">User Name</th>
                            <th className="px-1 py-1 border">Description</th>
                            <th className="px-1 py-1 border">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {loading ? (
                            <tr className="relative h-[100px]">
                              <Loader />
                            </tr>
                          ) : tickets_assign_user?.data?.length === 0 ? (
                            <NoDataFound colSpan={3} />
                          ) : (
                            tickets_assign_user?.data?.map((entry, index) => (
                              <tr key={index}>
                                <td className="px-1 py-1 border">
                                  {entry.FirstName} {entry.LastName}
                                </td>
                                <td className="px-1 py-1 border [word-break:break-word]">
                                  {entry.Description}
                                </td>
                                <td className="text-center">
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-danger-new btn-sm"
                                    data-bs-toggle="modal"
                                    data-bs-target="#deleteAssignUser"
                                    onClick={() =>
                                      setAssignUserIdToDelete(entry.Id)
                                    }
                                    disabled={
                                      tickets_assign_user?.data?.length <= 1
                                    }
                                  >
                                    <i className="ri-delete-bin-6-line label-icon align-middle " />
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <Pagination
                  handlePageChange={handlePageChange}
                  listingData={tickets_assign_user?.data}
                  totalResults={tickets_assign_user?.total}
                  totalPages={tickets_assign_user?.totalPages}
                  currentPage={tickets_assign_user?.currentPage}
                />
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <div
        className="modal fade"
        id="deleteAssignUser"
        tabIndex="-1"
        aria-labelledby="delete_Assign_User"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content overflow-hidden shadow-lg border-0 bg-transparent">
            <div className="modal-header bg-green-600 p-3 flex items-center justify-between text-white">
              <h5 className="modal-title font-semibold" id="delete_Assign_User">
                Confirm Delete
              </h5>
              <button
                type="button"
                className="btn-close text-white  font-bold bg-transparent border-0"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center text-gray-700 bg-white text-lg font-medium py-4">
              Are you sure you want to delete this User?
            </div>
            <div className="modal-footer flex justify-end gap-2 bg-gray-100 items-center py-3 border-0">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-toggle="modal"
                data-bs-target="#assignUser"
              >
                Back
              </button>
              <button
                type="button"
                className="btn btn-primary btn-primary-new btn-padding"
                data-bs-toggle="modal"
                data-bs-target="#deleteAssignUser"
                onClick={async () => {
                  await removeUser(id, assignUserIdToDelete);
                  document
                    .getElementById("close-delete-assignUser-modal-btn")
                    ?.click();
                  setAssignUserIdToDelete(null);
                }}
                disabled={deleteBtnLoader}
              >
                {deleteBtnLoader ? (
                  <div className="flex items-center gap-1">
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    />
                    Deleting...
                  </div>
                ) : (
                  "Delete"
                )}
              </button>
              <button
                id="close-delete-assignUser-modal-btn"
                data-bs-dismiss="modal"
                className="d-none"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
