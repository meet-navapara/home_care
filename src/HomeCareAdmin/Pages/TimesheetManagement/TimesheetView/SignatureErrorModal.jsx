import { useEffect, useState } from "react";

export function SignatureErrorModal({ error, onClose, dutiesError }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (error) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [error]);

  if (!error && !show) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#000] bg-opacity-60  transition-all duration-300 ease-out ${
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
    > 
      <div
        className={`bg-white modal-content overflow-hidden rounded shadow-2xl border border-gray-100 max-w-md w-full mx-4 transform transition-all duration-300 ease-out ${
          show ? "scale-100 translate-y-0" : "scale-95 -translate-y-4"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Error icon */}
        <div className="px-3 py-2 bg-gradient-to-r from-red-500 to-red-600 brn-bg flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <i className="ri-error-warning-line text-xl text-red-500" />
            </div>
            <h5 className="modal-title text-white font-semibold text-lg">
              Validation Error
            </h5>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded-full transition-all duration-200"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        {/* Error message */}
        
        <div
          className=" modal-body  py-8 px-4 text-gray-700  "
          dangerouslySetInnerHTML={{ __html: error }}
        ></div>

        {/* Action buttons */}
        <div className="modal-footer px-6 py-3 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <div className="hstack gap-3 justify-content-end flex items-center">
            <button
              type="button"
              onClick={onClose}
              className="bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 px-4 py-2 rounded font-medium transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
