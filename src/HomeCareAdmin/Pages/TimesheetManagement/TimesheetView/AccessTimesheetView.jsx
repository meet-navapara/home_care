import React, { useEffect, useState } from "react";
import logo from "../../../../assets/images/logo-dark.png";
import { useNavigate, useParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import InputMask from "react-input-mask";
import {
  OrgLogo,
  TimeSheetMgmtDataView,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import moment from "moment";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Alert } from "@mui/material";
import { TimeSheetGuestLogin } from "../../../../Redux/Thunks/AuthThunks";
import { GuestLoginSchema } from "../../../../FormsValidations/Validations";

export default function AccessTimesheetView() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(GuestLoginSchema),
  });

  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.timesheet_guest_login
  );

  const apiErrors = useSelector((state) => state?.apiStatus?.error);
  const logoData = useSelector((state) => state?.timesheet?.org_logo);
  const [localError, setLocalError] = useState("");

  const onSubmit = async (data) => {
    setLocalError("");

    const parsedDOB = data.DOB ? moment(data.DOB).format("MM/DD/YYYY") : "";

    const payload = {
      ...data,

      DOB: parsedDOB,
    };

    await dispatch(
      TimeSheetGuestLogin({
        data: payload,
        id,
        buttonKey: "timesheet_guest_login",
      })
    )
      .unwrap()
      .then((res) => {
        localStorage.setItem("authToken", JSON.stringify(res));
        localStorage.setItem("uniqueCode", id);
        if (res?.redirect == "single-visit") {
          navigate(`/single-visit`);
        } else {
          navigate(`/t/${id}`);
        }
      });
  };

  useEffect(() => {
    if (apiErrors) {
      if (typeof apiErrors === "object") {
        Object.entries(apiErrors).forEach(([field, message]) => {
          setError(field, { type: "manual", message });
        });
      } else {
        setLocalError(apiErrors);
        const timer = setTimeout(() => setLocalError(""), 5000);
        return () => clearTimeout(timer);
      }
    }
  }, [apiErrors]);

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
        onClick={onClick} // for opening the calendar popup
      />
    )
  );
  useEffect(() => {
    dispatch(OrgLogo(id));
  }, []);

  return (
    <div className="auth-page-wrapper">
      <div className="auth-page-content pb-0">
        <div className="container">
          <div className="row items-center h-[100vh] justify-content-center">
            <div className="col-md-8 col-lg-6 col-xl-5">
              <div className="card mt-4">
                {logoData?.Logo && (
                  <div className="text-center py-[10px]">
                    <div className="d-inline-block auth-logo">
                      <img
                        src={logoData?.Logo}
                        alt="Logo"
                        className="h-[80px] w-[200px] object-contain"
                      />
                    </div>
                  </div>
                )}
                <div className="card-body p-4">
                  {localError && (
                    <Alert className="mb-3" severity="error">
                      {localError}
                    </Alert>
                  )}
                  <div className="p-2">
                    <form onSubmit={handleSubmit(onSubmit)}>
                      {/* AttendancePIN */}
                      <div className="mb-3">
                        <label htmlFor="pin" className="form-label mb-0">
                          Attendance Pin
                        </label>
                        <input
                          id="pin"
                          type="text"
                          inputMode="numeric"
                          maxLength={10}
                          onInput={(e) =>
                            (e.currentTarget.value = e.currentTarget.value
                              .replace(/\D/g, "")
                              .slice(0, 10))
                          }
                          {...register("AttendancePIN")}
                          className={`form-control ${
                            errors?.AttendancePIN ? "is-invalid" : ""
                          }`}
                          placeholder="Enter Your Attendance Pin"
                        />
                        {errors?.AttendancePIN && (
                          <div className="invalid-feedback !block">
                            {errors?.AttendancePIN.message}
                          </div>
                        )}
                      </div>

                      {/* DOB */}
                      <div className="mb-3">
                        <label className="form-label mb-0" htmlFor="dob">
                          DOB
                        </label>
                        <Controller
                          name="DOB"
                          control={control}
                          render={({ field }) => (
                            <DatePicker
                              selected={
                                field.value ? new Date(field.value) : null
                              }
                              onChange={(date) => field.onChange(date)}
                              dateFormat="MM/dd/yyyy"
                              placeholderText="MM/DD/YYYY"
                              customInput={
                                <DateInput
                                  className={`form-control ${
                                    errors?.DOB ? "is-invalid" : ""
                                  }`}
                                />
                              }
                              showMonthDropdown
                              showYearDropdown
                              dropdownMode="select"
                              popperPlacement="bottom-start"
                              maxDate={new Date()}
                              isClearable
                            />
                          )}
                        />

                        {/* <Controller
                          name="DOB"
                          control={control}
                          render={({ field }) => (
                            <DatePicker
                              selected={field.value ? new Date(field.value) : null}
                              onChange={(date) => field.onChange(date)}
                              customInput={<CustomDateInput />}
                              dateFormat="MM/dd/yyyy"
                              showMonthDropdown
                              showYearDropdown
                              dropdownMode="select"
                              popperPlacement="bottom-start" // Ensures correct position
                              
                            />
                          )}
                        /> */}
                        {errors?.DOB && (
                          <div className="invalid-feedback !block">
                            {errors?.DOB.message}
                          </div>
                        )}
                      </div>

                      {/* Submit Button */}
                      <div className="mt-4">
                        <button
                          className="btn btn-itp py-2 text-white !bg-[#9c1510] w-100 btn-login p-0"
                          type="submit"
                          disabled={btnLoader}
                        >
                          {btnLoader ? (
                            <span className="flex items-center justify-center gap-2">
                              <div
                                className="spinner-border h-[15px] w-[15px] text-light"
                                role="status"
                              >
                                <span className="sr-only">Loading...</span>
                              </div>
                              Submitting...
                            </span>
                          ) : (
                            <span>Submit</span>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
