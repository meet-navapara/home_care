import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { TestReplication } from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/HomeCareThunks";
import PasswordInput from "../../../../../../Utility/PasswordToggle/PassswordInput";
import { EncryptData } from "../../../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../../../Utility/EncryptDecryptData/SafeDecrypt";

export default function HomeCareTestConnection() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.["testReplication"]
  );
  const errors = useSelector(
    (state) => state.apiStatus.error?.["testReplication"]
  );

  const onTestReplication = (data) => {
    const processValue = (val) => {
      if (!val) return "";
      const lastEqualIndex = val.lastIndexOf("=");
      const encryptedPart =
        lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
      const appendedPart =
        lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
      return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
    };

    const finalData = {
      ...data,
      Password: data?.Password && processValue(data?.Password?.trim()),
    };

    dispatch(
      TestReplication({ data: finalData, buttonKey: "testReplication" })
    );
  };
  return (
    <>
      <div className="row g-3 align-items-center mb-3 agency-detail-row">
        <div className="col">
          <label className="form-label mb-0 ft-14">Hostname</label>
          <input
            {...register("Hostname")}
            type="text"
            className="form-control form-control-sm w-100 w-100"
            placeholder="Hostname"
          />
          {errors?.Hostname && (
            <span className="text-danger">{errors?.Hostname}</span>
          )}
        </div>

        <div className="col">
          <label className="form-label mb-0 ft-14">Username</label>
          <input
            {...register("Username")}
            type="text"
            className="form-control form-control-sm w-100 w-100"
            placeholder="Username"
          />
          {errors?.Username && (
            <span className="text-danger">{errors?.Username}</span>
          )}
        </div>

        <div className="col">
          <label className="form-label mb-0 ft-14">Password</label>

          <input
            {...register("Password")}
            type="password"
            className="form-control form-control-sm w-100 w-100"
            placeholder="Password"
          />
          {errors?.Password && (
            <span className="text-danger">{errors?.Password}</span>
          )}
        </div>

        <div className="col">
          <label className="form-label mb-0 ft-14">Database</label>
          <input
            {...register("Database")}
            type="text"
            className="form-control form-control-sm w-100 w-100"
            placeholder="Database"
          />
          {errors?.Database && (
            <span className="text-danger">{errors?.Database}</span>
          )}
        </div>

        <div className="col pt-lg-mn-20">
          <button
            type="button"
            className="btn btn-success btn-success-new text-white ft-12 btn-add-agency text-nowrap"
            onClick={handleSubmit(onTestReplication)}
            disabled={btnLoader ? true : false}
          >
            {btnLoader ? (
              <div className="flex items-center gap-2">
                <div
                  className="spinner-border h-[15px] w-[15px] text-light"
                  role="status"
                >
                  <span className="sr-only">Loading...</span>
                </div>
                Test Connection
              </div>
            ) : (
              <>Test Connection</>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
