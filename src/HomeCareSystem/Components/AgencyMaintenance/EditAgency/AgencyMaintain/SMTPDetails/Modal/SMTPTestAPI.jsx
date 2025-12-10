import React from "react";
import { useForm } from "react-hook-form";
import formatPhoneNumber from "../../../../../../../Utility/FormatUSNumber/FormatUSNumber";
import { useDispatch, useSelector } from "react-redux";
import { agencyProviderTest } from "../../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/MessageDetailsThunks";
import { agencySMTPMailTest } from "../../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/SMTPDetailsThunks";
import { error } from "jquery";

export default function SMTPTestAPI({
  AgencyId,
  sendTestAPIData,
  setTestApiErr,
  setUpdateSMTPDetails,
}) {
  const { register, handleSubmit, reset } = useForm();

  const errors = useSelector(
    (state) => state.apiStatus.error?.test_smtp_api_modal
  );

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.test_smtp_api_modal
  );

  const dispatch = useDispatch();
  const testAPISubmit = async (data) => { 
    const { id, Id, ModuleId, Tested, ...filteredData } = sendTestAPIData;

    // Base payload — always included fields
    let updateData = {
      OfficeId: filteredData.OfficeId,
      FromEmail: filteredData.FromEmail,
      FromName: filteredData.FromName,
      SmtpApiType: filteredData.SmtpApiType,
      ToEmail: data?.ToEmail,
    };

    // Conditional merge based on SmtpApiType
    if (filteredData.SmtpApiType === "API") {
      updateData = {
        ...updateData,
        ClientId: filteredData.ClientId,
        ClientSecret: filteredData.ClientSecret,
        TenantId: filteredData.TenantId,
      };
    } else if (filteredData.SmtpApiType === "SMTP") {
      updateData = {
        ...updateData,
        Host: filteredData.Host,
        Port: filteredData.Port,
        Encryption: filteredData.Encryption,
        Username: filteredData.Username,
        Password: filteredData.Password,
      };
    }
    dispatch(
      agencySMTPMailTest({
        id: AgencyId,
        formData: updateData,
        buttonKey: `test_smtp_api_modal`,
      })
    )
      .unwrap()
      .then(() => {
        reset();
        document.getElementById("testsmtpApiClose").click();
        setUpdateSMTPDetails((prev) => { 
          if (prev?.IsITPSmtp) {
            const updatedProviders = prev.ITPSmtp.map((provider) => {
              if (provider.id === id) {
                return { ...provider, Tested: true };
              }
              return provider;
            });
            return { ...prev, ITPSmtp: updatedProviders };
          } else {
            const updatedProviders = prev.OtherProvider.map((provider) => {
              if (provider.id === id) {
                return { ...provider, Tested: true };
              }
              return provider;
            });
            return { ...prev, OtherProvider: updatedProviders };
          }
        });
      });
  };

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="test-smtp-api-modal"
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
              Test SMTP
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="testsmtpApiClose"
              onClick={() => reset()}
              aria-label="Close"
            />
          </div>
          <form onSubmit={handleSubmit(testAPISubmit)} className="relative">
            <div className="modal-body p-3">
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <label htmlFor="basiInput" className="form-label mb-0">
                    Email
                  </label>
                  <div className="input-group">
                    <input
                      autoComplete="off"
                      type="email"
                      className={`form-control form-control-sm w-100 w-100
                                  ${errors?.ToEmail ? "is-invalid" : ""} 
                                   `}
                      id="inlineFormInputGroupUsername"
                      placeholder="Email"
                      {...register("ToEmail")}
                    />
                  </div>
                  {errors?.ToEmail && (
                    <p className="invalid-feedback block leading-[normal]">
                      {errors?.ToEmail}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-footer m-0 bg-light">
              <div className="hstack gap-2 justify-content-end mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setTestApiErr({}), reset();
                  }}
                  id="testsmtpApiClose"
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
