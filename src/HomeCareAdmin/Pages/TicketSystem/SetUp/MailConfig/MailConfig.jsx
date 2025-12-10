import React, { useEffect, useState } from "react";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { TicketMailConfigSchema } from "../../../../../FormsValidations/Validations";
import { useDispatch, useSelector } from "react-redux";
import {
  GenerateAuthUrl,
  GetMailConfig,
  LogoutOutlookConfig,
  RefreshTokenData,
  SubmitMailConfig,
  TestConnection,
  ToggleOutlookCron,
  // TestGmailConnection
} from "../../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import Loader from "../../../../../Utility/Loader/Loader";
import { EncryptData } from "../../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../../Utility/EncryptDecryptData/SafeDecrypt";

const MailConfig = () => {
  const dispatch = useDispatch();

  const profileOrgId = useSelector((state) => state?.auth?.profile?.OrgId);

  const mailConfigData = useSelector(
    (state) => state?.ticketing?.get_mail_config
  );
  const loading = useSelector(
    (state) => state?.ticketing?.loading?.GetMailConfig
  );
  const outLookLoader = useSelector(
    (state) => state.apiStatus.loading?.["logout-outlook"]
  );
  const loginLoader = useSelector(
    (state) => state.apiStatus.loading?.["test_gmail_connection"]
  );
  const toggleCronLoader = useSelector(
    (state) => state.apiStatus.loading?.["toggle_cron"]
  );

  const {
    register,
    clearErrors,
    handleSubmit,
    setValue,
    watch,
    getValues,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(TicketMailConfigSchema),
    defaultValues: {
      Provider: "gmail",
      Email: "",
      ClientId: "",
      ClientSecret: "",
      TenantID: "",
      AppPassword: "",
      IsCronRunning: false,
      Id: null,
    },
  });
  const [selectedMail, setSelectedMail] = useState("");
  const [originalMailConfig, setOriginalMailConfig] = useState(null);
  const [isTestingGmail, setIsTestingGmail] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const mailType = [
    { label: "Select Provider", value: "" },
    { label: "Gmail", value: "gmail" },
    { label: "Outlook", value: "outlook" },
  ];
  const watchedValues = watch();

  const getMailConfigData = () => {
    dispatch(GetMailConfig());
  };

  useEffect(() => {
    getMailConfigData();
  }, []);

  useEffect(() => {
    if (mailConfigData) {
      setOriginalMailConfig(mailConfigData);
      const apiProvider = mailConfigData.Provider?.toLowerCase();
      if (apiProvider && !selectedMail) {
        setSelectedMail(apiProvider);
      }
      setValue("Provider", apiProvider || "gmail");
      const currentProvider = selectedMail.toLowerCase();
      const configData = mailConfigData[currentProvider];
      if (configData) {
        setValue("Email", configData.Email || "");
        setValue("ClientId", configData.ClientId || "");
        setValue("ClientSecret", configData.ClientSecret || "");
        setValue("TenantID", configData.TenantID || "");
        setValue("AppPassword", configData.AppPassword || "");
        setValue("IsCronRunning", configData.IsCronRunning || "");
        setValue("Id", configData.Id || null);
      } else {
        reset({
          Provider: currentProvider,
          Email: "",
          ClientId: "",
          ClientSecret: "",
          TenantID: "",
          AppPassword: "",
          IsCronRunning: false,
          Id: null,
        });
      }
    }
  }, [mailConfigData, selectedMail, setValue, reset]);

  const handleMailChange = (e) => {
    const selected = e.target.value;
    setSelectedMail(selected);
    setValue("Provider", selected);
    clearErrors();
    setTestResult(null);
    const configData = originalMailConfig?.[selected];
    if (configData) {
      setValue("Email", configData.Email || "");
      setValue("ClientId", configData.ClientId || "");
      setValue("ClientSecret", configData.ClientSecret || "");
      setValue("TenantID", configData.TenantID || "");
      setValue("AppPassword", configData.AppPassword || "");
    } else {
      setValue("Email", "");
      setValue("ClientId", "");
      setValue("ClientSecret", "");
      setValue("TenantID", "");
      setValue("AppPassword", "");
    }
  };

  const testGmailConnection = async () => {
    setIsTestingGmail(true);
    setTestResult(null);
    const processValue = (val) => {
      if (!val) return "";
      const lastEqualIndex = val.lastIndexOf("=");
      const encryptedPart =
        lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
      const appendedPart =
        lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
      return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
    };
    try {
      const response = await dispatch(
        TestConnection({
          data: {
            email: watchedValues.Email,
            appPassword: processValue(watchedValues.AppPassword),
          },
          buttonKey: "test_gmail_connection", // You can specify a button key if needed
        })
      ).unwrap();

      if (response.success) {
        setTestResult({
          success: true,
          message: "Gmail connection successful!",
        });
        return true;
      } else {
        setTestResult({
          success: false,
          message:
            response.message ||
            "Gmail connection failed. Please check your credentials.",
        });
        return false;
      }
    } catch (error) {
      console.error("Gmail test error:", error);
      setTestResult({
        success: false,
        message:
          error.message || "Failed to test Gmail connection. Please try again.",
      });
      return false;
    } finally {
      setIsTestingGmail(false);
    }
  };

  const handleGmailSubmit = async (data) => {
    if (!currentConfig?.IsOTLogin) {
      const isConnectionValid = await testGmailConnection();
      if (isConnectionValid) {
        const processValue = (val) => {
          if (!val) return "";
          const lastEqualIndex = val.lastIndexOf("=");
          const encryptedPart =
            lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
          const appendedPart =
            lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
          return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
        };
      
        await dispatch(
          SubmitMailConfig({
            data: {
              Provider: "gmail",
              Email: data.Email,
              AppPassword: processValue(data.AppPassword),
              ClientId: "",
              ClientSecret: "",
              TenantID: "",
              AccessToken: "",
              RefreshToken: "",
            },
            buttonKey: "submit_mail_config",
          })
        ).unwrap();
        getMailConfigData();
      }
    } else {
      const cronData = {
        OrgId: profileOrgId,
        toggle: data.IsCronRunning ? false : true,
      };
      await dispatch(
        ToggleOutlookCron({
          data: cronData,
          buttonKey: "toggle_cron",
        })
      ).unwrap();
    }
  };

  const getCurrentConfig = () => {
    const currentProvider = selectedMail.toLowerCase();
    return originalMailConfig?.[currentProvider];
  };

  const currentConfig = getCurrentConfig();
  const isOutlookLoggedIn =
    selectedMail.toLowerCase() === "outlook" &&
    currentConfig?.IsOTLogin === true;

  const handleOutlookSubmit = async (data, isOutlookLoggedIn) => {
    const processValue = (val) => {
      if (!val) return "";
      const lastEqualIndex = val.lastIndexOf("=");
      const encryptedPart =
        lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
      const appendedPart =
        lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
      return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
    };

    let updateData = {
      clientId: data.ClientId,
      tenantId: data.TenantID,
      email: data.Email,
      clientSecret: processValue(data.ClientSecret),
      Id: data.Id,
    };

    if (!isOutlookLoggedIn) {
      const response = await dispatch(
        GenerateAuthUrl({
          data: updateData,
          buttonKey: "generate_auth_url",
        })
      ).unwrap();

      const { authUrl, codeVerifier } = response;

      
      const popup = window.open(authUrl, "oauthPopup", "width=600,height=600");

      if (!popup) {
        console.error("Popup blocked! Please allow popups for this site.");
        return;
      }

      // ✅ Message listener
      const listener = async (event) => {
         // ✅ This should now log

        if (event.data?.type === "oauth_code") {
          const { code, stateData } = event.data;

          
          

          const json = await dispatch(
            RefreshTokenData({
              data: {
                ...stateData,
                code,
                codeVerifier: codeVerifier,
              },
              buttonKey: "refresh_token",
            })
          ).unwrap();

          

          if (json && localStorage.getItem("authToken")) {
            getMailConfigData();
            popup?.close();
          }
        }
      };

      
      window.addEventListener("message", listener);

      const checkClosed = setInterval(() => {
        if (popup.closed) {
          clearInterval(checkClosed);
          
          window.removeEventListener("message", listener);
        }
      }, 1000);
    } else {
      const cronData = {
        OrgId: profileOrgId,
        toggle: data.IsCronRunning ? false : true,
      };

      await dispatch(
        ToggleOutlookCron({
          data: cronData,
          buttonKey: "toggle_cron",
        })
      ).unwrap();

      getMailConfigData();
    }
  };

  const onSubmit = async (data) => {
    
    if (selectedMail.toLowerCase() === "gmail") {
      await handleGmailSubmit(data);
    } else if (selectedMail.toLowerCase() === "outlook") {
      await handleOutlookSubmit(data, isOutlookLoggedIn);
    }
  };
  
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");
    const state = urlParams.get("state");
    if (code && state && window.opener) {
      try {
        const parsedState = JSON.parse(decodeURIComponent(state));
        window.opener.postMessage({
          type: "oauth_code",
          code,
          stateData: parsedState,
        });
      } catch (err) {
        console.error("Invalid state format", err);
      }
      window.close();
    }
  }, []);

  const handleLogout = async () => {
    const cronData = {
      OrgId: profileOrgId,
      toggle: getValues("IsCronRunning") || "",
    };
    await dispatch(
      LogoutOutlookConfig({
        data: cronData,
        buttonKey: "logout-outlook",
      })
    ).unwrap();
    getMailConfigData();
  };

  return (
    <div className="main-content">
      <UseTitle formattedTitle="Mail Configuration | Ticketing System" />
      <div className="page-content pb-[35px]">
        <div className="container-fluid">
          <div className="py-1 mt-1">
            <h4 className="mb-0">Incoming Mail Configuration</h4>
          </div>
          <div className="card mt-1 mb-3">
            {loading ? (
              <div className="card-body relative h-[400px]">
                <Loader />
              </div>
            ) : (
              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="bg-light px-3 py-3 border mb-3">
                    <div className="row gy-2">
                      <div className=" col-xxl-4 col-md-6">
                        <div className="flex gap-2 items-center">
                          <label
                            htmlFor="Provider"
                            className="mb-0 text-nowrap form-label "
                          >
                            Provider :
                          </label>
                          <select
                            id="Provider"
                            {...register("Provider")}
                            onChange={handleMailChange}
                            value={selectedMail}
                            className={`form-select form-select-sm ${
                              errors.Provider ? "border border-danger" : ""
                            }`}
                          >
                            {mailType.map((item, index) => (
                              <option key={index + 1} value={item.value}>
                                {item.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.Provider && (
                          <p className="text-danger fs-12 mt-1">
                            {errors.Provider.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row gy-2">
                    {(selectedMail.toLowerCase() === "gmail" ||
                      selectedMail.toLowerCase() === "outlook") && (
                      <div className="col-xxl-4 col-md-6">
                        <label htmlFor="Email" className="mb-0 form-label">
                          Email *
                        </label>
                        <input
                          id="Email"
                          type="email"
                          className={`form-control form-control-sm w-100 ${
                            errors.Email ? "border border-danger" : ""
                          }`}
                          {...register("Email")}
                          placeholder="Enter your email address"
                        />
                        {errors.Email && (
                          <p className="text-danger fs-12 mt-1">
                            {errors.Email.message}
                          </p>
                        )}
                      </div>
                    )}
                    {selectedMail.toLowerCase() === "gmail" && (
                      <div className="col-xxl-4 col-md-6">
                        <label
                          htmlFor="AppPassword"
                          className="mb-0 form-label"
                        >
                          App Password *
                        </label>
                        <input
                          id="AppPassword"
                          type="password"
                          className={`form-control form-control-sm w-100 ${
                            errors.AppPassword ? "border border-danger" : ""
                          }`}
                          {...register("AppPassword")}
                          placeholder="Enter Gmail App Password"
                        />
                        {errors.AppPassword && (
                          <p className="text-danger fs-12 mt-1">
                            {errors.AppPassword.message}
                          </p>
                        )}
                        <small className="text-muted">
                          Generate App Password from Google Account settings
                        </small>
                      </div>
                    )}

                    {selectedMail.toLowerCase() === "outlook" && (
                      <>
                        <div className="col-xxl-4 col-md-6">
                          <label htmlFor="ClientId" className="mb-0 form-label">
                            Client ID *
                          </label>
                          <input
                            id="ClientId"
                            type="text"
                            className={`form-control form-control-sm w-100 ${
                              errors.ClientId ? "border border-danger" : ""
                            }`}
                            {...register("ClientId")}
                            placeholder="Enter Azure App Client ID"
                          />
                          {errors.ClientId && (
                            <p className="text-danger fs-12 mt-1">
                              {errors.ClientId.message}
                            </p>
                          )}
                        </div>
                        <div className="col-xxl-4 col-md-6">
                          <label
                            htmlFor="ClientSecret"
                            className="mb-0 form-label"
                          >
                            Client Secret *
                          </label>
                          <input
                            id="ClientSecret"
                            type="password"
                            className={`form-control form-control-sm w-100 ${
                              errors.ClientSecret ? "border border-danger" : ""
                            }`}
                            {...register("ClientSecret")}
                            placeholder="Enter Azure App Client Secret"
                          />
                          {errors.ClientSecret && (
                            <p className="text-danger fs-12 mt-1">
                              {errors.ClientSecret.message}
                            </p>
                          )}
                        </div>
                        <div className="col-xxl-4 col-md-6">
                          <label htmlFor="TenantID" className="mb-0 form-label">
                            Tenant ID *
                          </label>
                          <input
                            id="TenantID"
                            type="text"
                            className={`form-control form-control-sm w-100 ${
                              errors.TenantID ? "border border-danger" : ""
                            }`}
                            {...register("TenantID")}
                            placeholder="Enter Azure Tenant ID"
                          />
                          {errors.TenantID && (
                            <p className="text-danger fs-12 mt-1">
                              {errors.TenantID.message}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                    {(selectedMail.toLowerCase() === "outlook" ||
                      selectedMail.toLowerCase() === "gmail") && (
                      <div className="col-12">
                        <div className="mt-3 d-flex justify-content-end gap-2">
                          {currentConfig?.IsOTLogin ? (
                            <>
                              <button
                                type="button"
                                onClick={handleLogout}
                                className="btn btn-danger btn-sm fs-13"
                                disabled={outLookLoader}
                              >
                                {outLookLoader && (
                                  <span
                                    className="spinner-border spinner-border-sm me-1"
                                    role="status"
                                    aria-hidden="true"
                                  ></span>
                                )}
                                Logout
                                {selectedMail === "gmail" ? "Gmail" : "Outlook"}
                              </button>
                              <button
                                type="submit"
                                className="btn btn-warning btn-sm fs-13"
                                disabled={toggleCronLoader}
                              >
                                {toggleCronLoader ? (
                                  <i className="spinner-border spinner-border-sm me-1"></i>
                                ) : null}
                                {currentConfig?.IsCronRunning
                                  ? "Stop Cron"
                                  : "Start Cron"}
                              </button>
                            </>
                          ) : (
                            <button
                              type="submit"
                              className="btn btn-primary btn-sm fs-13 d-flex align-items-center gap-2"
                              disabled={loginLoader}
                            >
                              {loginLoader && (
                                <span
                                  className="spinner-border spinner-border-sm"
                                  role="status"
                                  aria-hidden="true"
                                ></span>
                              )}
                              {selectedMail.toLowerCase() === "gmail"
                                ? "Test & Save Gmail Config"
                                : "Login & Save Outlook Config"}
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </form>
                {currentConfig && (
                  <div className="mt-4 p-3 bg-light border rounded">
                    <h6 className="mb-2">Current Configuration Status</h6>
                    <div className="row">
                      <div className="col-md-6">
                        <small>
                          <strong>Email:</strong> {currentConfig.Email}
                        </small>
                      </div>
                      <div className="col-md-6">
                        <small>
                          <strong>Provider:</strong> {currentConfig.Provider}
                        </small>
                      </div>
                      {selectedMail.toLowerCase() === "outlook" && (
                        <>
                          <div className="col-md-6">
                            <small>
                              <strong>Login Status:</strong>
                              <span
                                className={`ms-1 badge ${
                                  currentConfig.IsOTLogin
                                    ? "bg-success"
                                    : "bg-danger"
                                }`}
                              >
                                {currentConfig.IsOTLogin
                                  ? "Connected"
                                  : "Disconnected"}
                              </span>
                            </small>
                          </div>
                          <div className="col-md-6">
                            <small>
                              <strong>Cron Status:</strong>
                              <span
                                className={`ms-1 badge ${
                                  currentConfig.IsCronRunning
                                    ? "bg-success"
                                    : "bg-secondary"
                                }`}
                              >
                                {currentConfig.IsCronRunning
                                  ? "Active"
                                  : "In- Active"}
                              </span>
                            </small>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MailConfig;
