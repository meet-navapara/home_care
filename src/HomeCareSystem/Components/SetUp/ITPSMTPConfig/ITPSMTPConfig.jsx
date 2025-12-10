import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  edititpSmtpConfig,
  itpSmtpConfig,
} from "../../../../Redux/Thunks/SetupThunks/ITPSMTPConfigThunk";
import { useForm } from "react-hook-form";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import { ITPSMTPConfigSchema } from "../../../../FormsValidations/Validations";
import { yupResolver } from "@hookform/resolvers/yup";
import { EncryptData } from "../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../Utility/EncryptDecryptData/SafeDecrypt";
import ReusableButton from "../../../../Utility/GloballyButton/ReusableButton";

export default function ITPSMTPConfig() {
  const dispatch = useDispatch();

  const ITPSMTPConfigData = useSelector(
    (state) => state?.ITPSMTPConfig?.itpSmtpConfig
  );
  const ITPSMTPConfigLoading = useSelector(
    (state) => state?.apiStatus?.loading?.updateITPSMTP
  );
  const apiErrors = useSelector((state) => state?.apiStatus?.error);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(ITPSMTPConfigSchema),
    defaultValues: {
      Host: "",
      Port: "",
      Username: "",
      Password: "",
      Encryption: "3",
      FromName: "",
      FromEmail: "",
    },
  });

  useEffect(() => {
    dispatch(itpSmtpConfig());
  }, [dispatch]);

  useEffect(() => {
    if (ITPSMTPConfigData) {
      const formData = {
        Host: ITPSMTPConfigData?.Host || "",
        Port: ITPSMTPConfigData?.Port || "",
        Username: ITPSMTPConfigData?.Username || "",
        Password: ITPSMTPConfigData?.Password || "",
        Encryption: String(ITPSMTPConfigData?.Encryption || "3"),
        FromName: ITPSMTPConfigData?.FromName || "",
        FromEmail: ITPSMTPConfigData?.FromEmail || "",
      };

      // ReviewNotes Done:-P2- Validate and remove setValue
      reset(formData);
    }
  }, [ITPSMTPConfigData, reset]);

  const onSubmit = (data) => {
    // Step 1: Handle Password Logic
    const value = data.Password;
    const lastEqualIndex = value.lastIndexOf("=");

    const encryptedPart =
      lastEqualIndex !== -1 ? value.slice(0, lastEqualIndex + 1) : value;
    const appendedPart =
      lastEqualIndex !== -1 ? value.slice(lastEqualIndex + 1) : "";

    let finalValue = "";
    try {
      finalValue = SafeDecrypt(encryptedPart) + appendedPart;
    } catch (err) {
      finalValue = value; // fallback in case decryption fails
    }

    data.Password = EncryptData(finalValue.trim());

    dispatch(
      edititpSmtpConfig({
        id: ITPSMTPConfigData?.Id,
        formData: data,
        buttonKey: "updateITPSMTP",
      })
    );
  };

  useEffect(() => {
    if (apiErrors) {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "server", message });
      });
    }
  }, [apiErrors, setError]);

  return (
    <div className="main-content">
      <UseTitle formattedTitle="ITP SMTP Config" />
      <div className="page-content">
        <h3 className="mt-2 ft-w600 heading-api-title text-dark ft-18">
          ITP SMTP Config
        </h3>

        <form className="p-3" onSubmit={handleSubmit(onSubmit)}>
          <div className="row gy-2 mt-2 mb-2 border bg-[#fff] p-3 agency-detail-row">
            {/* Host */}
            <div className="col-xxl-4 col-md-6 mb-2">
              <label className="form-label mb-0 ft-14">
                Host <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Host"
                className={`form-control form-control-sm w-100 ${
                  errors?.Host ? "is-invalid" : ""
                }`}
                {...register("Host")}
              />
              {errors?.Host && (
                <p className="invalid-feedback">{errors?.Host?.message}</p>
              )}
            </div>

            {/* Port */}
            <div className="col-xxl-4 col-md-6 mb-2">
              <label className="form-label mb-0 ft-14">
                Port <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Port"
                className={`form-control form-control-sm w-100 ${
                  errors?.Port ? "is-invalid" : ""
                }`}
                {...register("Port")}
              />
              {errors?.Port && (
                <p className="invalid-feedback">{errors?.Port?.message}</p>
              )}
            </div>

            {/* Username */}
            <div className="col-xxl-4 col-md-6 mb-2">
              <label className="form-label mb-0 ft-14">
                Username <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Username"
                className={`form-control form-control-sm w-100 ${
                  errors?.Username ? "is-invalid" : ""
                }`}
                {...register("Username")}
              />
              {errors?.Username && (
                <p className="invalid-feedback">{errors?.Username?.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="col-xxl-4 col-md-6 mb-2">
              <label className="form-label mb-0 ft-14">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                placeholder="Password"
                className={`form-control form-control-sm w-100 ${
                  errors?.Password ? "is-invalid" : ""
                }`}
                {...register("Password")}
              />
              {errors?.Password && (
                <p className="invalid-feedback">{errors?.Password?.message}</p>
              )}
            </div>

            {/* Encryption */}
            <div className="col-xxl-4 col-md-6 mb-2">
              <label className="form-label mb-0 ft-14">Encryption</label>
              <select
                className={`form-select form-select-sm ${
                  errors?.Encryption ? "is-invalid" : ""
                }`}
                {...register("Encryption")}
              >
                <option value="3">None</option>
                <option value="1">SSL</option>
                <option value="2">TLS</option>
              </select>
              {errors?.Encryption && (
                <p className="invalid-feedback">
                  {errors?.Encryption?.message}
                </p>
              )}
            </div>

            {/* From Name */}
            <div className="col-xxl-4 col-md-6 mb-2">
              <label className="form-label mb-0 ft-14">
                From Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="From Name"
                className={`form-control form-control-sm w-100 ${
                  errors?.FromName ? "is-invalid" : ""
                }`}
                {...register("FromName")}
              />
              {errors?.FromName && (
                <p className="invalid-feedback">{errors?.FromName?.message}</p>
              )}
            </div>

            {/* From Email */}
            <div className="col-xxl-4 col-md-6 mb-2">
              <label className="form-label mb-0 ft-14">
                From Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="From Email"
                className={`form-control form-control-sm w-100 ${
                  errors?.FromEmail ? "is-invalid" : ""
                }`}
                {...register("FromEmail")}
              />
              {errors?.FromEmail && (
                <p className="invalid-feedback">{errors?.FromEmail?.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="text-end">
              <ReusableButton
                type="submit"
                label="Update"
                isLoading={ITPSMTPConfigLoading}
                isDisabled={ITPSMTPConfigLoading}
                className="ft-13 btn btn-success inline-flex items-center btn-success-new shadow btn-padding btn-xs text-white"
                loaderSize="sm" // (Optional: only if you want to customize loader class)
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
