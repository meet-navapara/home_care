import React from "react";
import { Link } from "react-router-dom";

export default function ImageModel({ src, onClose }) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30 z-[10000]"
      onClick={onClose}
    >
      <div
        className="relative w-auto max-w-[70vw] max-h-[90vh] bg-white rounded-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-green-600 text-white px-4 py-2">
          <h5 className="m-0 text-white text-lg font-semibold">
            Image Preview
          </h5>
          <button
            onClick={onClose}
            className="text-white text-3xl hover:text-gray-300"
          >
            &times;
          </button>
        </div>

        <div className="flex flex-col items-center justify-center p-4">
          <img
            src={src}
            alt="Full size attachment"
            className="max-h-[50vh] object-contain rounded shadow-lg"
          />
          <Link
            to={src}
            download
            target="_blank"
            className="mt-3 inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow"
          >
            Download Image
          </Link>
        </div>
      </div>
    </div>
  );
}
