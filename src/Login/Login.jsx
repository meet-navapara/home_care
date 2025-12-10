import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { login, userModules } from "../Redux/Thunks/AuthThunks"; // ✅ Thunk Import
import logo from "../assets/images/logo-dark.png";

import { Alert } from "@mui/material";
import PasswordInput from "../Utility/PasswordToggle/PassswordInput";
import UseTitle from "../Utility/UseTitle/UseTitle";
import { yupResolver } from "@hookform/resolvers/yup";
import { LoginSchema } from "../FormsValidations/Validations";
import MfaLogin from "../MfaLogin/MfaLogin";

export default function Login() {
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(LoginSchema),
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  //ReviewNotes:-P2- Remove unuse Variable an unusual imports
  const from = location.state?.from?.pathname;
  const previousLogin = location.state?.role;
  const loading = useSelector((state) => state.apiStatus.loading?.["login"]);
  const error = useSelector((state) => state.apiStatus.error);
  const moduleLoading = useSelector(
    (state) => state?.auth?.loading?.["userModules"]
  );
  const redirectFirstModule = useSelector(
    (state) => state?.auth?.user_permission
  );

  const [rememberMe, setRememberMe] = useState(false);
  const [localError, setLocalError] = useState("");
  const [mfaUserId, setMfaUserId] = useState(null);
  const [mfaRequired, setMfaRequired] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    const savedRememberMe = localStorage.getItem("rememberMe") === "true";

    if (savedRememberMe && savedEmail) {
      setValue("Email", savedEmail);
      setRememberMe(true);
    }
  }, [setValue]);
  const authToken = JSON.parse(localStorage.getItem("authToken"));

  useEffect(() => {
    if (authToken && authToken?.role != "guest_timesheet_user") {
      //ReviewNotes:-P1- Need to validate and fix this, why are we redirecting to dashboard again
      navigate("/");
      if (authToken?.role === "System") {
        navigate("/dashboard");
      }
    }
  }, [authToken, location.pathname]);

  const onSubmit = async (data) => {
    try {
      setLocalError("");
      const response = await dispatch(
        login({ data, buttonKey: "login" })
      ).unwrap();

      if (response.mfaRequired) {
        setMfaRequired(true);
        setMfaUserId(response.userId);
      } else {
  //ReviewNotes:-P0- authToken Remove from Local Storage and use HttpOnly Secure Cookie
        localStorage.setItem("authToken", JSON.stringify(response));

        if (rememberMe) {
          localStorage.setItem("rememberedEmail", data.Email);
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("rememberedEmail");
          localStorage.removeItem("rememberMe");
        }
        if (response?.role === "System") {
          navigate(
            from == "reset-password" ? "/dashboard" : from || "/dashboard"
          ); // 👈 Redirect to intended route
        } else {
          navigate("/");
         
        }
      }
    } catch (err) {
      console.error("Login failed:", err);
      setMfaRequired(false);
      if (typeof err === "object") {
        if (err?.errors) {
          Object.entries(err.errors).forEach(([field, message]) => {
            setError(field, { type: "manual", message });
          });
        } else if (err?.message) {
          setLocalError(err.message);
        } else {
          setLocalError("Something went wrong.");
        }
      }
    }
    // }
  };

  useEffect(() => {
    if (error) {
      if (typeof error === "object") {
        Object.entries(error).forEach(([field, message]) => {
          setError(field, { type: "manual", message });
        });
      } else {
        setLocalError(error);
        const timer = setTimeout(() => {
          setLocalError("");
        }, 5000);
        return () => clearTimeout(timer);
      }
    }
  }, [error]);

  return (
    <div>
      <UseTitle formattedTitle="Login" />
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
                    {localError && (
                      <Alert className="mb-3" severity="error">
                        {localError}
                      </Alert>
                    )}
                    {mfaRequired ? (
                      <MfaLogin
                        userId={mfaUserId}
                        setMfaRequired={setMfaRequired}
                      />
                    ) : (
                      <div className="p-2">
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
                              {...register("Email")}
                            />
                            {errors.Email && (
                              <div className="invalid-feedback !block">
                                {errors.Email.message}
                              </div>
                            )}
                          </div>
                          <div className="mb-3">
                            <div className="float-end">
                              <Link
                                to="/forgot-password"
                                className="text-muted"
                              >
                                Forgot password?
                              </Link>
                            </div>
                            <label
                              className="form-label"
                              htmlFor="password-input"
                            >
                              Password
                            </label>
                            <div className="position-relative auth-pass-inputgroup mb-3">
                              <PasswordInput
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
                          </div>
                          <div className="form-check">
                            <input
                              autoComplete="off"
                              className="form-check-input"
                              type="checkbox"
                              id="auth-remember-check"
                              checked={rememberMe}
                              onChange={() => setRememberMe(!rememberMe)}
                            />
                            <label
                              className="form-check-label"
                              htmlFor="auth-remember-check"
                            >
                              Remember me
                            </label>
                          </div>
                          <div className="mt-4">
                            <button
                              className="btn btn-itp py-2 text-white !bg-[#9c1510] w-100 btn-login p-0"
                              type="submit"
                              disabled={loading}
                            >
                              {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                  <div
                                    className="spinner-border h-[15px] w-[15px] text-light"
                                    role="status"
                                  >
                                    <span className="sr-only">Loading...</span>
                                  </div>
                                  Sign In
                                </span>
                              ) : (
                                <span>Sign In</span>
                              )}
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-4 text-center"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
