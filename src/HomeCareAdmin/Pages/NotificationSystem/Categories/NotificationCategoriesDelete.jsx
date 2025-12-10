import React from "react";
import { CategoriesListing, deleteCategoriesData } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useDispatch, useSelector } from "react-redux";

export default function NotificationCategoriesDelete({ deleteId ,fetchCategories }) {
  const dispatch = useDispatch();
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading["delete-category"]
  );

  const handleDelete = () => {
    dispatch(
      deleteCategoriesData({ id: deleteId, buttonKey: "delete-category" })
    )
      .unwrap()
      .then(() => {
       fetchCategories();
        document.getElementById("notification-categories-delete-close").click();
      });
  };
  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id={`notificationCategoriesDelete`}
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
              id={`notification-categories-delete-close`}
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
                onClick={handleDelete}
                disabled={btnLoader}
              >
                {btnLoader ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-1" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <i className="ri-check-line align-bottom" />
                    Yes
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
