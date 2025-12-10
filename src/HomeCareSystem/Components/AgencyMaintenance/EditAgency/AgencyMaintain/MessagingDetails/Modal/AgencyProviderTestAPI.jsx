import React from "react";
import { useForm } from "react-hook-form";
import formatPhoneNumber from "../../../../../../../Utility/FormatUSNumber/FormatUSNumber";
import { useDispatch, useSelector } from "react-redux";
import { agencyProviderTest } from "../../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/MessageDetailsThunks";

export default function AgencyProviderTestAPI({
  AgencyId,
  sendTestAPIData,
  updateMessageDetails,
  setUpdateMessageDetails,
}) {
  const { register, handleSubmit, setValue, watch, reset } = useForm();

  const errors = useSelector((state) => state.apiStatus.error?.test_api_modal);
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.test_api_modal
  );

  const dispatch = useDispatch();
  const testAPISumit = async (data) => {
    const {
      id,
      Id,
      ModuleId,
      OfficeId,
      Tested,
      SenderPhoneNumber,
      ...filteredData
    } = sendTestAPIData;
    let updateData = {
      ...filteredData,
      SenderPhoneNumber: SenderPhoneNumber?.replace(/\D/g, ""),
      ToPhoneNumber: data?.ToPhoneNumber?.replace(/\D/g, ""),
    };
    dispatch(
      agencyProviderTest({
        id: AgencyId,
        formData: updateData,
        buttonKey: `test_api_modal`,
      })
    )
      .unwrap()
      .then(() => {
        reset();
        document.getElementById("testApiClose").click();
        setUpdateMessageDetails((prev) => {
          const updatedProviders = prev.OtherProvider.map((provider) => {
            if (provider.id === id) {
              return { ...provider, Tested: true };
            }
            return provider;
          });

          return {
            ...prev,
            OtherProvider: updatedProviders,
          };
        });
      });
  };

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="test-api-modal"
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
              Test Message Details
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="testApiClose"
              aria-label="Close"
            />
          </div>
          <form onSubmit={handleSubmit(testAPISumit)} className="relative">
            <div className="modal-body p-3">
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <label htmlFor="basiInput" className="form-label mb-0">
                    Phone Number
                  </label>
                  <div className="input-group">
                    <input
                      autoComplete="off"
                      type=""
                      className={`form-control form-control-sm w-100 w-100
                                   ${errors?.ToPhoneNumber ? "is-invalid" : ""}
                                   `}
                      id="inlineFormInputGroupUsername"
                      placeholder="Number"
                      value={watch("ToPhoneNumber")}
                      {...register("ToPhoneNumber")}
                      onChange={(e) =>
                        setValue(
                          "ToPhoneNumber",
                          formatPhoneNumber(e.target.value)
                        )
                      }
                      maxLength={14}
                    />
                  </div>
                  {errors?.ToPhoneNumber && (
                    <p className="invalid-feedback block leading-[normal]">
                      {errors.ToPhoneNumber}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-footer m-0 bg-light">
              <div className="hstack gap-2 justify-content-end mt-3">
                <button
                  type="button"
                  id="testApiClose"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  No
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  id="addNewFolder"
                  // onClick={() => DeleteListing(id)}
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
                      Yes
                    </div>
                  ) : (
                    <>
                      <i className="ri-check-line me-1" />
                      Yes
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
