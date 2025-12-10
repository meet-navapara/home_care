import React from "react";
import Select from "react-select";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  AddMergeTickets,
  GetMergeMainTicket,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useDispatch, useSelector } from "react-redux";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";

// ✅ Yup validation schema
const validationSchema = yup.object().shape({
  mainTicket: yup.object().required("Main Ticket is required"),
  subTicket: yup.object().required("Sub Ticket is required"),
});

export default function TicketMergeModel({
  MergeTicket,
  ticketMetricsData,
  getTickets,
  filtersFromURL,
}) {
  const dispatch = useDispatch();

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const mainTicket = watch("mainTicket");
  const subTicket = watch("subTicket");

  const errorMessage = useSelector((state) => state.apiStatus.error);
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.merge_tickets
  );
  const loading = useSelector(
    (state) => state?.ticketing?.loading?.GetMergeMainTicket
  );

  const ticketOptions =
    MergeTicket?.data?.map((ticket) => ({
      value: ticket.Id,
      label: `#${ticket.TicketCode} - ${ticket.Subject}`,
    })) || [];

  const mainTicketOptions = ticketOptions.filter(
    (ticket) => ticket.value !== subTicket?.value
  );

  const subTicketOptions = ticketOptions.filter(
    (ticket) => ticket.value !== mainTicket?.value
  );

  const getMainTicket = () => {
    dispatch(GetMergeMainTicket());
  };

  const handleMergeTicket = (data) => {
    const payload = {
      mainTicketId: data.mainTicket?.value,
      subTicketId: data.subTicket?.value,
    };

    dispatch(AddMergeTickets({ data: payload, buttonKey: "merge_tickets" }))
      .unwrap()
      .then(() => {
        reset();
        document.getElementById("setPhoneCarrier-close").click();
        ticketMetricsData();
        getTickets(filtersFromURL);
      });
  };

  return (
    <div>
      {/* Modal start */}
      <div
        className="modal fade zoomIn chatbox-modal"
        id="mergeTickets"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title">Merge Ticket</h5>
              <button
                type="button"
                className="btn-close"
                id="setPhoneCarrier-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => {
                  reset({ mainTicket: null, subTicket: null });
                  dispatch(clearError());
                }}
              />
            </div>

            <form onSubmit={handleSubmit(handleMergeTicket)}>
              <div className="modal-body p-3">
                <div className="col-lg-12 mb-3">
                  <label htmlFor="mainTicket" className="form-label mb-0">
                    Main Ticket
                  </label>

                  {/* ReviewNotes:-P2- Start from Here and explain controller */}
                  <Controller
                    name="mainTicket"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={mainTicketOptions}
                        value={
                          mainTicketOptions.find(
                            (option) => option.value === field.value?.value
                          ) || null
                        }
                        onChange={(selectedOption) =>
                          field.onChange(selectedOption)
                        }
                        isSearchable
                        isClearable
                        isLoading={loading}
                        onMenuOpen={getMainTicket}
                        classNamePrefix="react-select"
                        className={`react-select-container ${
                          errorMessage.mainTicketId ? "is-invalid" : ""
                        }`}
                      />
                    )}
                  />
                  {errors.mainTicket && (
                    <span className="text-danger small">
                      {errors.mainTicket.message}
                    </span>
                  )}
                  {errorMessage?.mainTicketId && (
                    <span className="text-danger small">
                      {errorMessage.mainTicketId}
                    </span>
                  )}
                </div>

                {/* Sub Ticket */}
                <div className="col-lg-12 mb-3">
                  <label htmlFor="subTicket" className="form-label mb-0">
                    Sub Ticket
                  </label>
                  <Controller
                    name="subTicket"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={subTicketOptions}
                        value={
                          subTicketOptions.find(
                            (option) => option.value === field.value?.value
                          ) || null
                        }
                        isClearable
                        isDisabled={!mainTicket}
                        isSearchable
                        onChange={(selectedOption) =>
                          field.onChange(selectedOption)
                        }
                        classNamePrefix="react-select"
                        className={`react-select-container ${
                          errorMessage.subTicketId ? "is-invalid" : ""
                        }`}
                      />
                    )}
                  />
                  {errors.subTicket && (
                    <span className="text-danger small">
                      {errors.subTicket.message}
                    </span>
                  )}
                  {errorMessage?.subTicketId && (
                    <span className="text-danger small">
                      {errorMessage.subTicketId}
                    </span>
                  )}
                </div>
              </div>

              <div className="modal-footer m-0 bg-light">
                <div className="hstack gap-2 justify-content-end mt-3">
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new btn-padding"
                    data-bs-dismiss="modal"
                    onClick={() => {
                      reset({ mainTicket: null, subTicket: null });
                      dispatch(clearError());
                    }}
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
                        Merge
                      </div>
                    ) : (
                      <>
                        <i className="ri-restart-line me-2" />
                        Merge
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
