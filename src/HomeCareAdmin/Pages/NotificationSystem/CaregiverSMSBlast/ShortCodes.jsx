import { Modal } from "bootstrap/dist/js/bootstrap.bundle.min";
import React from "react";

export default function ShortCodes({ onShortcodeClick }) {
  const shortcodes = ["#FirstName#", "#LastName#"];
  const modalRef = React.useRef(null);
  const [modalInstance, setModalInstance] = React.useState(null);

  React.useEffect(() => {
    const modalElement = document.getElementById("addShortcode");
    const bsModal = new Modal(modalElement);
    setModalInstance(bsModal);

    return () => {
      if (bsModal) {
        bsModal.dispose();
      }
    };
  }, []);

  const handleClick = (shortcode) => {
    onShortcodeClick(shortcode);
    if (modalInstance) {
      modalInstance.hide();
    }
  };

  return (
    <div>
      <div
        className="modal fade zoomIn"
        id="addShortcode"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="#">
                Shortcodes
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="shortCode-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              {shortcodes.map((code) => (
                <p
                  key={code}
                  className="mb-1 text-[20px] cursor-pointer text-primary"
                  onClick={() => handleClick(code)}
                >
                  {code}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
