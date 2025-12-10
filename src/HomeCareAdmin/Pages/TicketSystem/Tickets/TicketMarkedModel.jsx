import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import {
  markCompleteTickets,
  TicketingSystemTickets,
  TicketsMetricsData,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useDispatch, useSelector } from "react-redux";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";
import { TicketMarkCompleteSchema } from "../../../../FormsValidations/Validations";
import { useEffect } from "react";

export default function TicketMarkedModel({
  id,
  getTickets,
  viewTicketById,
  filtersFromURL,
}) {
  const dispatch = useDispatch();
  const errorMessage = useSelector((state) => state.apiStatus.error);
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.mark_complete
  );

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
    clearErrors,
  } = useForm({
    resolver: yupResolver(TicketMarkCompleteSchema),
    defaultValues: {
      Reason: "",
    },
  });

  useEffect(() => {
    if (errorMessage) {
      Object.keys(errorMessage).forEach((key) => {
        setError(key, { type: "server", message: errorMessage[key] });
      });
    }
  }, [errorMessage]);

  const onClose = () => {
    dispatch(clearError());
    reset();
    clearErrors();
  };

  const onSubmit = async (data) => {
    const payload = { Id: id, Reason: data.Reason };
    await dispatch(
      markCompleteTickets({
        data: payload,
        buttonKey: "mark_complete",
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById(`addFolderBtn-close-${id}`)?.click();
        reset();
        if (getTickets) {
          getTickets(filtersFromURL);
        }
        if (viewTicketById) {
          viewTicketById(id);
        }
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

  return (
    <div>
      <div
        className="modal fade zoomIn"
        id="markComplete"
        tabIndex="-1"
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-success-subtle brn-bg">
              <h4 className="modal-title" id="createFolderModalLabel">
                Resolved
              </h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id={`addFolderBtn-close-${id}`}
                aria-label="Close"
                onClick={onClose}
              ></button>
            </div>
            <form
              autoComplete="off"
              className="needs-validation createfolder-form"
              id="createfolder-form"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className="modal-body">
                <div className="row">
                  <div className=" col-lg-12">
                    <div className="mb-0">
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Reason for Mark Complete
                      </label>
                      <textarea
                        className={`form-control form-control-sm ${
                          errors.Reason ? "is-invalid" : ""
                        }`}
                        id="exampleFormControlTextarea5"
                        rows="3"
                        {...register("Reason")}
                      ></textarea>
                      {/* Display validation or server-side errors */}
                      {errors.Reason && (
                        <span className="text-danger small">
                          {errors.Reason.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer bg-light pt-2 pb-2">
                <div className="hstack gap-2 justify-content-end">
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new btn-padding"
                    data-bs-dismiss="modal"
                    onClick={onClose}
                  >
                    <i className="ri-close-line align-bottom"></i>
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary flex items-center gap-1 btn-primary-new btn-padding"
                    id="addNewFolder"
                    disabled={btnLoader}
                  >
                    {btnLoader && (
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></span>
                    )}
                    Save
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Modal end */}
    </div>
  );
}
