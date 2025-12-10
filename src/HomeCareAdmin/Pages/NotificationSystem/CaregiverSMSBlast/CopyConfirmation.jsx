import React from "react";

export default function CopyConfirmation({ confirmCopy, btnLoader }) {
  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="caregiverSmsBlastCopy"
      tabIndex={-1}
      aria-labelledby="caregiverSmsDeleteLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-md">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title">Copy Blast</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <h1 className="text-center text-[20px] my-5">
              Do you want to Copy this Blast ?
            </h1>
          </div>

          <div className="modal-footer m-0 bg-light">
            <div className="hstack gap-2 justify-content-end mt-3">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-dismiss="modal"
              >
                <i className="ri-close-line align-bottom" />
                No
              </button>
              <button
                type="button"
                className="btn btn-primary btn-primary-new btn-padding"
                onClick={confirmCopy}
                disabled={btnLoader}
              >
                {btnLoader ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-1"
                      role="status"
                    />
                    Copying...
                  </>
                ) : (
                  <>
                    <i className="ri-check-line me-1" /> Yes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
