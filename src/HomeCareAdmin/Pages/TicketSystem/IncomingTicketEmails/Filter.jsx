import React from "react";
import { useSearchParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import InputMask from "react-input-mask";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";

export default function Filter({ getIncomingTicketEmailsData }) {
  const { register, handleSubmit, control, reset } = useForm();
  const [searchParams, setSearchParams] = useSearchParams();

  const onSubmit = (data) => {
    const newParams = {};
    if (data.Email) newParams.Email = data.Email;
    if (data.Subject) newParams.Subject = data.Subject;
    if (data.ReceiveDate)
      newParams.ReceiveDate = moment(data.ReceiveDate).format("MM/DD/YYYY");

    setSearchParams(newParams);
    getIncomingTicketEmailsData();
  };

  const onReset = () => {
    reset();
    setSearchParams({});
    getIncomingTicketEmailsData();
  };
  const DateInput = React.forwardRef(
    ({ value, onClick, onChange, placeholder, className }, ref) => (
      <InputMask
        mask="99/99/9999"
        maskChar={null}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={className}
        ref={ref}
        onClick={onClick}
      />
    )
  );

  return (
    <div className="card mb-2 relative z-10 mt-3">
      <div
        className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
        id="accordionFlushExample"
      >
        <div className="accordion-item">
          <div className="accordion-header" id="flush-heading1">
            <button
              className="accordion-button collapsed pading-filter-heading border"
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
            aria-labelledby="flush-heading1"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row gy-1">
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Email</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Email"
                      {...register("Email")}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Subject</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Subject"
                      {...register("Subject")}
                    />
                  </div>

                  <div className="col-xl-3 col-sm-6 mb-1">
                    <label className="mb-0">Receive Date</label>
                    <Controller
                      name="ReceiveDate"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          selected={field.value ? new Date(field.value) : null}
                          onChange={(date) => field.onChange(date)}
                          dateFormat="MM/dd/yyyy"
                          placeholderText="MM/DD/YYYY"
                          customInput={
                            <DateInput
                              className={`form-control form-control-sm `}
                            />
                          }
                          showMonthDropdown
                          showYearDropdown
                          dropdownMode="select"
                          // maxDate={new Date()}
                          isClearable
                          popperPlacement="bottom-start"
                        />
                      )}
                    />
                  </div>

                  <div className="col-xl-auto col-sm-6">
                    <div className="mt-3">
                      <button
                        type="submit"
                        className="btn btn-primary btn-sm fs-13 me-1"
                      >
                        Filter
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm fs-13 btn-danger"
                        onClick={onReset}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
