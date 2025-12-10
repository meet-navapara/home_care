import React from "react";

export default function NeedHelpModal({ videoUrl }) {
  return (
    <div
      className="modal fade"
      id="needHelpModal"
      tabIndex={-1}
      aria-labelledby="needHelpModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 shadow-lg relative">
          {/* 🟢 Keep original close button style */}
          <button
            type="button"
            className="btn-close right-[-20px] top-[-20px] z-10 absolute p-2 bg-white opacity-100 rounded-full max-sm:!right-[0px] max-sm:-top-[35px]"
            data-bs-dismiss="modal"
            aria-label="Close"
          />

          {/* Modal Content */}
          <div className="modal-body overflow-hidden rounded-lg p-0 bg-black">
            {videoUrl ? (
              <iframe
                className="w-full h-[500px] rounded-none"
                src={getEmbeddedVideoUrl(videoUrl)}
                allowFullScreen
               data-tooltip="Support Video"
              />
            ) : (
              <div className="w-full h-[500px] flex flex-col items-center justify-center bg-gray-100 text-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-16 h-16 mb-4 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 11-10 10A10 10 0 0112 2z"
                  />
                </svg>
                <h2 className="text-xl font-medium">No Video Available</h2>
                <p className="text-sm mt-2">Please check back later.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export const getEmbeddedVideoUrl = (url) => {
  if (!url) return "";

  const youtubeMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^\s&?]+)/,
  );
  if (youtubeMatch) {
    return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
  }

  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return "";
};
