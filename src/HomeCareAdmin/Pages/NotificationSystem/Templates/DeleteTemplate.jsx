import React from "react";
import { useSelector } from "react-redux";

export default function DeleteTemplate({ confirmDelete , btnLoader }) {

    
  return (
      <div
       className="modal fade zoomIn chatbox-modal"
        id="notification-template-delete"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title">Delete Template</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                disabled={btnLoader} 
              />
            </div>
            <div className="modal-body">
              <h1 className="text-center text-[20px] my-5">
                Do you want to delete this Template?
              </h1>
            </div>

            <div className="modal-footer m-0 bg-light">
              <div className="hstack gap-2 justify-content-end mt-3">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                  disabled={btnLoader} 
                >
                  <i className="ri-close-line align-bottom" />
                  No
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-primary-new btn-padding"
                  onClick={confirmDelete}
                  disabled={btnLoader} 
                >
                  {btnLoader ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                      Deleting...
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