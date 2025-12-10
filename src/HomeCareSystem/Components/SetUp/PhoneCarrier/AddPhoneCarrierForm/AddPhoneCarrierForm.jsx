import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { RiAddLine } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";

import { addPhoneCarriers } from "../../../../../Redux/Thunks/SetupThunks/PhoneCarrierThunks";
import { yupResolver } from "@hookform/resolvers/yup";
import { PhoneCarrierSchema } from "../../../../../FormsValidations/Validations";
import ReusableButton from "../../../../../Utility/GloballyButton/ReusableButton";

export default function AddPhoneCarrierForm({ phoneCarrierListing }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(PhoneCarrierSchema),
  });
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.apiStatus);
  const apiErrors = useSelector((state) => state.apiStatus.error?.addCarrier);

  // Handle form submission
  const onSubmit = async (data) => {
    const payload = {
      ...Object.fromEntries(
        Object.entries(data).map(([key, value]) => [
          key,
          typeof value === "string" ? value?.trim() : value, // Trim only if value is a string
        ])
      ),
    };

    dispatch(addPhoneCarriers({ formData: payload, buttonKey: "addCarrier" }))
      .unwrap()
      .then(() => {
        reset(); // Reset form after submission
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
      <div className="row mt-2">
        <div className="col-12">
          <div className="card mb-3">
            <div className="card-body pb-4">
              <h4 className="mt-2 text-[1.21875rem] font-[500] text-dark">
                Add Phone Carrier
              </h4>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div
                  className={`row gap-3 ${
                    Object.keys(errors).length > 0
                      ? "items-center"
                      : " items-end"
                  }  mt-4`}
                >
                  {/* Carrier Name */}
                  <div className="col-lg-3">
                    <label className="form-label mb-0">Carrier</label>
                    <div className="input-group">
                      <input
                        autoComplete="off"
                        type="text"
                        className={`form-control form-control-sm w-100 w-100 ${
                          errors?.CarrierName ? "is-invalid" : ""
                        }`}
                        {...register("CarrierName")}
                      />
                    </div>
                    {errors?.CarrierName && (
                      <p className="invalid-feedback block leading-[normal]">
                        {errors?.CarrierName?.message}
                      </p>
                    )}
                  </div>

                  {/* Endpoint URL */}
                  <div className="col-lg-3">
                    <label className="form-label mb-0">Endpoint URL</label>
                    <div className="input-group">
                      <input
                        autoComplete="off"
                        type="text"
                        className={`form-control form-control-sm w-100 w-100 ${
                          errors?.EndpointUrl ? "is-invalid" : ""
                        }`}
                        {...register("EndpointUrl")}
                      />
                    </div>
                    {errors?.EndpointUrl && (
                      <p className="invalid-feedback block leading-[normal]">
                        {errors?.EndpointUrl?.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="col-lg-4 ">
                    <ReusableButton
                      type="submit"
                      label="Add"
                      icon={RiAddLine} // Or pass null if you're using class-based icon
                      iconClassName="ri-add-line" // for class-based icon (if using Remix icons directly)
                      isLoading={loading["addCarrier"]}
                      isDisabled={loading["addCarrier"]}
                      className="btn btn-success flex items-center ft-13 btn-padding btn-success-new shadow green-btn btn-padding"
                    />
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
