import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { Alert } from "@mui/material";

import logo from "../assets/images/logo-dark.png";
import UseTitle from "../Utility/UseTitle/UseTitle";
import { SetNewPassword } from "../Redux/Thunks/AuthThunks";
import { useDispatch, useSelector } from "react-redux";
import { ResetPswrdSchema } from "../FormsValidations/Validations";
import { yupResolver } from "@hookform/resolvers/yup";
import PassswordInput from "../Utility/PasswordToggle/PassswordInput";

export default function ResetPassword() {
  // Initialize the useForm hook
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: yupResolver(ResetPswrdSchema) });

  const navigate = useNavigate();

  const location = useLocation();
  const dispatch = useDispatch();

  const [printError, setPrintError] = useState("");
  const btnLoader = useSelector(
    (state) => state.apiStatus?.loading?.resetPswrd
  );
  const apiErrors = useSelector((state) => state.apiStatus?.error?.resetPswrd);

  const onSubmit = async (data) => {
    const parseToken = {
      ...data,
      Token: new URLSearchParams(location.search)?.get("token"),
    };

    await dispatch(
      SetNewPassword({ data: parseToken, buttonKey: `resetPswrd` })
    )
      .unwrap()
      .then(() => {
        navigate("/login", {
          state: {
            from: location,
          }, // 👈 store where they came from
        });
      });
  };

  useEffect(() => {
    if (apiErrors) {
      if (typeof apiErrors === "object") {
        if (apiErrors?.Token) {
          setPrintError(apiErrors?.Token); // Set local apiErrors state
          const timer = setTimeout(() => {
            setPrintError(""); // Remove error after 5 seconds
          }, 5000);

          return () => clearTimeout(timer); // Cleanup only if timer was set
        }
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
  }, [apiErrors, setError]);

  return (
    <div>
      <UseTitle formattedTitle="Reset Password" />
      <div className="auth-page-wrapper ">
        <div className="auth-page-content pb-0">
          <div className="container">
            <div className="row items-center h-[100vh] justify-content-center">
              <div className="col-md-8 col-lg-6 col-xl-5">
                <div className="card mt-4">
                  <div className="text-center py-[10px]">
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
                            New Password
                          </label>

                          <PassswordInput
                            apiErrors={errors?.Password?.message}
                            register={register}
                            name="Password"
                          />

                          {errors.Password && (
                            <div className="invalid-feedback !block">
                              {errors.Password.message}
                            </div>
                          )}
                        </div>
                        <div className="mb-3">
                          <label htmlFor="email" className="form-label">
                            Confirm Password
                          </label>
                          <PassswordInput
                            apiErrors={errors?.ConfirmPassword?.message}
                            register={register}
                            name="ConfirmPassword"
                          />

                          {errors.ConfirmPassword && (
                            <div className="invalid-feedback !block">
                              {errors.ConfirmPassword.message}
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
                                Reset Password
                              </span>
                            ) : (
                              <span>Reset Password</span>
                            )}
                          </button>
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
