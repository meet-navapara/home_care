import React from "react";

import { useDispatch, useSelector } from "react-redux";
import { deleteTicketingSystem } from "../../../../../Redux/Thunks/Admin/TicketingSystemThunks";

export default function DeleteModal({ id, data, filters, getCategoriesData }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.apiStatus);

  const DeleteTicketCategory = async (id) => {
    await dispatch(
      deleteTicketingSystem({
        id,
        buttonKey: `ticketing-categories-delete-${id}`,
      })
    )
      .unwrap()

      .then(() => {
        document
          .getElementById(`ticketing-categories-delete-close${id}`)
          .click();
        getCategoriesData(filters);
      });
  };

  return (
    <>
      {/*modal edit phone carrier*/}
      <div
        className="modal fade zoomIn chatbox-modal"
        id={`ticketing-categories-delete-${id}`}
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
                Delete Category
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id={`ticketing-categories-delete-close${id}`}
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <h1 className="text-center text-[20px] my-5">
                Do you want to delete this Category ?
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
                  id="addNewFolder"
                  onClick={() => {
                    DeleteTicketCategory(id);
                  }}
                  disabled={loading[`ticketing-categories-delete-${id}`]}
                >
                  {loading[`ticketing-categories-delete-${id}`] ? (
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
                      <i className="ri-check-line me-1" /> Yes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* END layout-wrapper */}
    </>
  );
}
