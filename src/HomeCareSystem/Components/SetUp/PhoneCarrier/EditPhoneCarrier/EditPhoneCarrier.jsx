import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { editPhoneCarriers } from "../../../../../Redux/Thunks/SetupThunks/PhoneCarrierThunks";
import { yupResolver } from "@hookform/resolvers/yup";
import { PhoneCarrierSchema } from "../../../../../FormsValidations/Validations";
import ReusableButton from "../../../../../Utility/GloballyButton/ReusableButton";

export default function EditPhoneCarrier({
  phoneCarrierId,
  updatePhoneCarrier,

  phoneCarrierListing,
}) {
  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(PhoneCarrierSchema),
    defaultValues: updatePhoneCarrier,
  });
  const dispatch = useDispatch();

  let btnLoader = useSelector(
    (state) => state.apiStatus.loading[`editPhoneCarrier-${phoneCarrierId}`]
  );
  let apiErrors = useSelector(
    (state) =>
      state.apiStatus.error?.[`editPhoneCarrier-${phoneCarrierId}`] || {}
  );

  useEffect(() => {
    if (updatePhoneCarrier) {
      const { CarrierName, EndpointUrl } = updatePhoneCarrier;

      reset({
        CarrierName: CarrierName || "",
        EndpointUrl: EndpointUrl || "",
      });
    }
  }, [updatePhoneCarrier, reset]);

  const handleUpdate = async (updatePhoneCarrier) => {
    const data = {
      ...Object.fromEntries(
        Object.entries(updatePhoneCarrier).map(([key, value]) => [
          key,
          typeof value === "string" ? value?.trim() : value,
        ])
      ),
    };

    dispatch(
      editPhoneCarriers({
        id: phoneCarrierId,
        formData: data,
        buttonKey: `editPhoneCarrier-${phoneCarrierId}`,
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("addFolderBtn-close").click();
        phoneCarrierListing();
      });
  };

  useEffect(() => {
    if (apiErrors) {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "server", message });
      });
    }
  }, [apiErrors]);

  return (
    <div>
      {/*modal edit phone carrier*/}
      <div
        className="modal fade zoomIn chatbox-modal"
        id="editPhoneCarrier"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="#">
                Edit Phone Carrier
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
                onClick={() => {
                  clearErrors();
                }}
              />
            </div>
            <form onSubmit={handleSubmit(handleUpdate)} method="PUT">
              <div className="modal-body p-3">
                <div className="row">
                  <div className="col-lg-6 mb-3">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Carrier
                    </label>
                    <div className="input-group">
                      <input
                        autoComplete="off"
                        type="text"
                        className={`form-control form-control-sm w-100 w-100 ${
                          errors?.CarrierName ? "is-invalid" : ""
                        }`}
                        id="inlineFormInputGroupUsername"
                        placeholder="Telgo"
                        {...register("CarrierName")}
                      />
                    </div>
                    {errors?.CarrierName && (
                      <p className="invalid-feedback block leading-[normal]">
                        {errors?.CarrierName?.message}
                      </p>
                    )}
                  </div>
                  <div className="col-lg-6 mb-3">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Endpoint URL
                    </label>
                    <div className="input-group">
                      <input
                        autoComplete="off"
                        type="text"
                        className={`form-control form-control-sm w-100 w-100 ${
                          errors?.EndpointUrl ? "is-invalid" : ""
                        }`}
                        id="inlineFormInputGroupUsername"
                        {...register("EndpointUrl")}
                        placeholder="https://www.google.com/"
                      />
                    </div>
                    {errors?.EndpointUrl && (
                      <p className="invalid-feedback block leading-[normal]">
                        {errors?.EndpointUrl?.message}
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
                    onClick={() => clearErrors()}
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
                    className="btn btn-primary flex items-center btn-primary-new btn-padding"
                    icon={() => <i className="ri-restart-line me-1" />}
                  />
                  {/* <button
                    type="submit"
                    className="btn btn-primary btn-primary-new btn-padding"
                    id="addNewFolder"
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
                        Update
                      </div>
                    ) : (
                      <>
                        <i className="ri-restart-line me-2" />
                        Update
                      </>
                    )}
                  </button> */}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
