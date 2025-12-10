import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ConfirmationModal({
  id,
  entityId,
  entityName,
  modalId,
  title = "Delete Confirmation",
  message,
  action,
  payloadKey,
  buttonKey,
  onSuccess,
  confirmButtonText = "Yes",
  cancelButtonText = "No",
  confirmButtonClass = "btn btn-primary btn-primary-new btn-padding",
  cancelButtonClass = "btn btn-danger btn-danger-new btn-padding",
  dontShow = false,
  parentModalId,
  reopenParentOnClose = true,
  handleSelectAll,
  setShowCallAgentModal,
  showCallAgentModal,
}) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.apiStatus);

  const handleConfirm = async () => {
    const payload = {
      [payloadKey]: entityId,
      buttonKey,
    };
    try {
      const response = await dispatch(action(payload)).unwrap();
      if (response?.message) {
        // handleSelectAll()
        // Hide confirmation modal
        if (parentModalId) {
          document.getElementById(`return-${modalId}`)?.click();
        } else {
          document.getElementById(`close-${modalId}`)?.click();
        }

        if (onSuccess) onSuccess();
      }
    } catch (error) {
      console.error("Action failed:", error);
    }
  };

  return (
    <>

    <div
      className={`modal ${
        showCallAgentModal && "show d-block z-[11111111] "
      } fade zoomIn chatbox-modal`}
      id={modalId}
      tabIndex={-1}
      aria-labelledby={`${modalId}-label`}
      aria-hidden="true"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
    >
      <div className="modal-dialog modal-dialog-centered modal-md">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close"
              {...(!showCallAgentModal && {
                ...(parentModalId
                  ? { "data-bs-toggle": "modal" }
                  : { "data-bs-dismiss": "modal" }),
              })}
              {...(parentModalId && { href: `#${parentModalId}` })}
              id={`${parentModalId ? "return" : "close"}-${modalId}`}
              aria-label="Close"
              {...showCallAgentModal && { onClick: () => setShowCallAgentModal(false) }}
            />
          </div>
          <div className="modal-body">
            <h1 className="text-center text-[20px] my-5 p-3">
              {message || `Do you want to delete ${entityName}?`}
            </h1>
          </div>
          <div className="modal-footer m-0 bg-light">
            <div className="hstack gap-2 justify-content-end mt-3">
              {!dontShow && (
                <button
                  type="button"
                  className={cancelButtonClass}
                  {...(!showCallAgentModal && {
                    ...(parentModalId
                      ? { "data-bs-toggle": "modal" }
                      : { "data-bs-dismiss": "modal" }),
                  })}
                  {...(parentModalId && { href: `#${parentModalId}` })}
                  role="button"
                   {...showCallAgentModal && { onClick: () => setShowCallAgentModal(false) }}
                >
                  <i className="ri-close-line align-bottom" />
                  {cancelButtonText}
                </button>
              )}
              <button
                type="button"
                {...(dontShow && { "data-bs-dismiss": "modal" })}
                className={confirmButtonClass}
                onClick={handleConfirm}
                disabled={loading[buttonKey]}
              >
                {loading[buttonKey] ? (
                  <div className="flex items-center gap-2">
                    <div
                      className="spinner-border h-[15px] w-[15px] text-light"
                      role="status"
                    >
                      <span className="sr-only">Loading...</span>
                    </div>
                    {confirmButtonText}
                  </div>
                ) : (
                  <>
                    <i className="ri-check-line me-1" />
                    {confirmButtonText}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
     {showCallAgentModal && (
        <div className="modal-backdrop z-[10901111] fade show" />
      )}
    </>
  );
}
