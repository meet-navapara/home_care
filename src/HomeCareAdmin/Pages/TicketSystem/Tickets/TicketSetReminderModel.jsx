import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import DatePicker from "react-datepicker";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteSetReminder,
  setReminderTickets,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useLocation, useNavigate } from "react-router-dom";
import { DateTimeFromISOString } from "../../../../Utility/DateTimeFromISOString/DateTimeFromISOString";
import { TicketSetReminderSchema } from "../../../../FormsValidations/Validations";

export default function TicketSetReminderModel({
  id,
  handleOpenSetReminderModal,
}) {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const setReminderListingData = useSelector(
    (state) => state?.ticketing?.reminder_data
  );
  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.set_reminder
  );
  const errorMessage = useSelector((state) => state.apiStatus.error);

  const [selectedReminderId, setSelectedReminderId] = useState(null);

  // Hook Form
  const {
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
    clearErrors,
  } = useForm({
    resolver: yupResolver(TicketSetReminderSchema),
    defaultValues: {
      ReminderDate: null,
    },
  });

  useEffect(() => {
    if (errorMessage) {
      Object.keys(errorMessage).forEach((key) => {
        setError(key, { type: "server", message: errorMessage[key] });
      });
    }
  }, [errorMessage]);
  // On Close: reset and clear errors
  const onClose = () => {
    dispatch(clearError());
    clearErrors();
    reset();
  };

  const onSubmit = async (data) => {
    const payload = {
      TicketId: id,
      ReminderDate: data.ReminderDate
        ? moment(data.ReminderDate).format("MM/DD/YYYY hh:mm A")
        : "",
    };
    await dispatch(
      setReminderTickets({
        data: payload,
        buttonKey: "set_reminder",
      })
    )
      .unwrap()
      .then(() => {
        reset();
        handleOpenSetReminderModal(id);
        dispatch(clearError());
      })
      .catch((err) => {
        if (typeof err === "object") {
          Object.keys(err).forEach((key) => {
            setError(key, { type: "server", message: err[key] });
          });
        }
      });
  };

  const DeleteSetReminder = async (reminderId) => {
    await dispatch(
      deleteSetReminder({
        Id: reminderId,
        buttonKey: `set-reminder-delete-${id}`,
      })
    )
      .unwrap()
      .then(() => {
        handleOpenSetReminderModal(id);
      });
  };

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
  };

  return (
    <div>
      {/* Main Modal */}
      <div
        className="modal fade zoomIn chatbox-modal"
        id="setReminder"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title">Set Reminder Ticket</h5>
              <button
                type="button"
                className="btn-close"
                id="set-reminder-close"
                data-bs-dismiss="modal"
                onClick={onClose}
                aria-label="Close"
              />
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="modal-body p-3">
                <div className="col-lg-12">
                  <label htmlFor="reminderDateTime" className="form-label mb-0">
                    Reminder Date & Time
                  </label>
                  <div className="input-group">
                    <Controller
                      name="ReminderDate"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          selected={field.value}
                          onChange={field.onChange}
                          showTimeSelect
                          timeFormat="hh:mm aa"
                          dateFormat="MM/dd/yyyy hh:mm aa"
                          placeholderText="Select Date & Time"
                          className={`form-control form-control-sm ${
                            errors.ReminderDate ? "is-invalid" : ""
                          }`}
                          minDate={new Date()}
                        />
                      )}
                    />
                    {errors.ReminderDate && (
                      <div className="invalid-feedback d-block">
                        {errors.ReminderDate.message}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="modal-footer m-0 bg-light">
                <div className="hstack gap-2 justify-content-end mt-3">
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
                        Set Reminder
                      </div>
                    ) : (
                      <>
                        <i className="ri-restart-line me-2" />
                        Set Reminder
                      </>
                    )}
                  </button>
                </div>
              </div>
              {/* List of reminders */}
              <div className="col-xl-12 p-3">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive max-h-[350px] overflow-y-auto">
                      <table className="table table-tickets table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead>
                          <tr className="bg-green">
                            <th>Reminder Date / Time</th>
                            <th className="w-160 text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {setReminderListingData?.data?.length > 0 ? (
                            setReminderListingData?.data?.map((reminder) => (
                              <tr key={reminder.Id}>
                                <td>
                                  {DateTimeFromISOString(reminder.ReminderDate)}
                                </td>
                                <td className="sm-btn text-center">
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-danger-new btn-sm me-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#deleteReminderConfirmModal"
                                    onClick={() =>
                                      setSelectedReminderId(reminder.Id)
                                    }
                                  >
                                    <i className="ri-delete-bin-line label-icon align-middle" />
                                  </button>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={2} className="text-center">
                                No reminders set.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <Pagination
                  handlePageChange={handlePageChange}
                  listingData={setReminderListingData?.data}
                  totalResults={setReminderListingData?.total}
                  totalPages={setReminderListingData?.totalPages}
                  currentPage={setReminderListingData?.currentPage}
                />
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <div
        className="modal fade"
        id="deleteReminderConfirmModal"
        tabIndex="-1"
        aria-labelledby="deleteReminderConfirmLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded overflow-hidden shadow-lg border-0 bg-transparent">
            <div className="modal-header bg-green-600 p-3 flex items-center justify-between text-white">
              <h5
                className="modal-title font-semibold"
                id="deleteReminderConfirmLabel"
              >
                Confirm Delete
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center text-gray-700 bg-white text-lg font-medium py-4">
              Are you sure you want to delete this reminder?
            </div>
            <div className="modal-footer flex justify-end gap-2 bg-gray-100 items-center py-3 border-0">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-toggle="modal"
                data-bs-target="#setReminder"
              >
                Back
              </button>
              <button
                type="button"
                className="btn btn-primary btn-primary-new btn-padding"
                data-bs-toggle="modal"
                data-bs-target="#setReminder"
                onClick={() => {
                  DeleteSetReminder(selectedReminderId);
                  document.getElementById("close-delete-modal-btn")?.click();
                }}
              >
                Delete
              </button>
              <button
                id="close-delete-modal-btn"
                data-bs-dismiss="modal"
                className="d-none"
              ></button>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
    </div>
  );
}
