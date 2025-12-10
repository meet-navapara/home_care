import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";

import { Alert } from "@mui/material";

import logo from "../assets/images/logo-dark.png";
import UseTitle from "../Utility/UseTitle/UseTitle";
import { ForgetPasswordByEmail } from "../Redux/Thunks/AuthThunks";
import { useDispatch, useSelector } from "react-redux";
import { ForgetPswrdSchema } from "../FormsValidations/Validations";
import { yupResolver } from "@hookform/resolvers/yup";

export default function ForgetPassword() {
  // Initialize the useForm hook
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: yupResolver(ForgetPswrdSchema) });

  const dispatch = useDispatch();

  const [printError, setPrintError] = useState("");
  const btnLoader = useSelector(
    (state) => state.apiStatus?.loading?.forgetPswrd
  );
  const apiErrors = useSelector((state) => state.apiStatus?.error?.forgetPswrd);

  // Form submit handler
  const onSubmit = async (data) => {
    await dispatch(
      ForgetPasswordByEmail({ data, buttonKey: `forgetPswrd` })
    ).unwrap();
  };

  useEffect(() => {
    if (apiErrors) {
      if (typeof apiErrors === "object") {
        Object.entries(apiErrors).forEach(([field, message]) => {
          setError(field, { type: "manual", message });
        });
      } else {
        setPrintError(apiErrors); // Set local apiErrors state

        const timer = setTimeout(() => {
          setPrintError(""); // Remove error after 5 seconds
        }, 5000);

        return () => clearTimeout(timer); // Cleanup only if timer was set
      }
    }
  }, [apiErrors]);

  return (
    <div>
      <UseTitle formattedTitle="Forget Password" />
      <div className="auth-page-wrapper ">
        <div className="auth-page-content pb-0">
          <div className="container">
            <div className="row items-center h-[100vh] justify-content-center">
              <div className="col-md-8 col-lg-6 col-xl-5">
                <div className="card mt-4">
                  <div className="py-[10px] text-center">
                    <div className="d-inline-block auth-logo">
                      <img src={logo} alt="Logo" className="h-[100px]" />
                    </div>
                  </div>

                  <div className="card-body p-4 mt-4">
                    {printError && (
                      <Alert className="mb-3" severity="error">
                        {printError}
                      </Alert>
                    )}
                    <div className="p-2">
                      {/* Form start */}
                      <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                          <label htmlFor="email" className="form-label">
                            Email
                          </label>
                          <input
                            autoComplete="off"
                            type="text"
                            className={`form-control ${
                              errors.Email ? "is-invalid" : ""
                            }`}
                            id="email"
                            placeholder="Enter Email"
                            {...register("Email")}
                          />
                          {errors.Email && (
                            <div className="invalid-feedback !block">
                              {errors.Email.message}
                            </div>
                          )}
                        </div>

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
                                Forgot Password
                              </span>
                            ) : (
                              <span>Forgot Password</span>
                            )}
                          </button>
                        </div>
                        <div className="text-center mt-4">
                          <Link to="/login" className="text-muted">
                            Login?
                          </Link>
                        </div>
                      </form>
                      {/* Form end */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
