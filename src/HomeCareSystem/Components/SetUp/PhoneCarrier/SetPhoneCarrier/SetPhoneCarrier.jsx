import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editPhoneCarriers } from "../../../../../Redux/Thunks/SetupThunks/PhoneCarrierThunks";
import { useForm } from "react-hook-form";
import { EncryptData } from "../../../../../Utility/EncryptDecryptData/EncryptData";
import { SafeDecrypt } from "../../../../../Utility/EncryptDecryptData/SafeDecrypt";
import ReusableButton from "../../../../../Utility/GloballyButton/ReusableButton";

export default function SetPhoneCarrier({
  updatePhoneCarrier,
  handleUpdateChange,
  phoneCarrierId,
  phoneCarrierListing,
}) {
  const {
    register,
    clearErrors,
    setError,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading[`setPhoneCarrier-${phoneCarrierId}`]
  );
  let apiErrors = useSelector(
    (state) =>
      state.apiStatus.error?.[`setPhoneCarrier-${phoneCarrierId}`] || {}
  );

  const handleUpdate = async () => {
    const processValue = (val) => {
      if (!val) return "";
      const lastEqualIndex = val.lastIndexOf("=");
      const encryptedPart =
        lastEqualIndex !== -1 ? val.slice(0, lastEqualIndex + 1) : val;
      const appendedPart =
        lastEqualIndex !== -1 ? val.slice(lastEqualIndex + 1) : "";
      return EncryptData(SafeDecrypt(encryptedPart) + appendedPart);
    };

    const data = {
      ...Object.fromEntries(
        Object.entries(updatePhoneCarrier).map(([key, value]) => {
          let trimmedVal = typeof value === "string" ? value.trim() : value;

          // apply encryption only to specific keys
          if (key === "Key" || key === "Secret") {
            trimmedVal = processValue(trimmedVal);
          }

          return [key, trimmedVal];
        })
      ),
    };

    dispatch(
      editPhoneCarriers({
        id: phoneCarrierId,
        formData: data,
        buttonKey: `setPhoneCarrier-${phoneCarrierId}`,
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("setPhoneCarrier-close").click();
        phoneCarrierListing();
        reset({ Key: "", Secret: "" });
      });
  };

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  useEffect(() => {
    reset({
      Key: updatePhoneCarrier?.Key || "",
      Secret: updatePhoneCarrier?.Secret || "",
    });
  }, [updatePhoneCarrier, reset]);

  return (
    <div>
      <div
        className="modal fade zoomIn chatbox-modal"
        id="setPhoneCarrier"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title">API Info</h5>
              <button
                type="button"
                className="btn-close"
                id="setPhoneCarrier-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => {
                  clearErrors();
                }}
              />
            </div>

            <form onSubmit={handleSubmit(handleUpdate)}>
              <div className="modal-body p-3">
                <div className="row">
                  <div className="col-lg-6 mb-3">
                    <label htmlFor="keyInput" className="form-label mb-0">
                      Key
                    </label>
                    <div className="input-group">
                      <input
                        autoComplete="off"
                        type="password"
                        className="form-control form-control-sm w-100"
                        id="keyInput"
                        {...register("Key")}
                        value={updatePhoneCarrier?.Key}
                        onChange={handleUpdateChange}
                        name="Key"
                      />
                    </div>
                    {errors.EndpointUrl && (
                      <p className="invalid-feedback block leading-[normal]">
                        {errors.EndpointUrl.message}
                      </p>
                    )}
                  </div>
                  <div className="col-lg-6 mb-3">
                    <label htmlFor="secretInput" className="form-label mb-0">
                      Secret
                    </label>
                    <div className="input-group">
                      <input
                        autoComplete="off"
                        type="password"
                        className="form-control form-control-sm w-100"
                        id="secretInput"
                        {...register("Secret")}
                        value={updatePhoneCarrier?.Secret}
                        onChange={handleUpdateChange}
                        name="Secret"
                      />
                    </div>
                    {errors.EndpointUrl && (
                      <p className="invalid-feedback block leading-[normal]">
                        {errors.EndpointUrl.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="modal-footer m-0 bg-light">
                <div className="hstack gap-2 justify-content-end mt-3">
                  <ReusableButton
                    type="button"
                    label="Close"
                    className="btn btn-danger btn-danger-new btn-padding"
                    icon={() => (
                      <i className="ri-close-line align-bottom me-1" />
                    )}
                    data-bs-dismiss="modal"
                  />

                  <ReusableButton
                    type="submit"
                    label="Update"
                    isLoading={btnLoader}
                    isDisabled={btnLoader}
                    className="btn btn-primary btn-primary-new btn-padding"
                    icon={() => <i className="ri-restart-line me-1" />}
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
