import React from "react";
import { Link } from "react-router-dom";
import Pagination from "../../../../../Utility/Pagination/Pagination";

const VideoModel = () => {
  return (
    <div
      className="modal fade"
      id="videomodel"
      tabIndex={-1}
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          <div className="modal-header pt-2 pb-2">
            <h1 className="modal-title fs-4 fw-medium " id="exampleModalLabel">
              Bundle Videos
            </h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body pb-0">
            <div className="input-group input-group-sm mb-3 w-25">
              <input
                type="text"
                className="form-control"
                aria-label="Sizing example input"
                aria-describedby="inputGroup-sizing-sm"
              />
              <span className="input-group-text" id="inputGroup-sizing-sm">
                {" "}
                <i className="ri-search-line" data-tooltip="Delete"></i>
              </span>
            </div>
            <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
              <thead className="table-light">
                <tr className="bg-green">
                  <th wdith="2%">
                    Video <br />
                    Id
                  </th>
                  <th width="20%">Video Title</th>
                  <th>Video Thumbnail</th>
                  <th>Video Description</th>
                  <th>
                    Hours <br />
                    Awarded
                  </th>
                  <th>Status </th>
                  <th className="w-110">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>(1)</td>
                  <td>Human Connection to Patient Care Empathy</td>
                  <td className="p-1">
                    <img
                      className="w-[100px]"
                      src="/src/assets/images/agency7.png"
                    />
                  </td>
                  <td>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Tempore rerum voluptatum earum qui fuga cumque ipsa esse
                    dolores repellendus porro.
                  </td>
                  <td>4 Min</td>
                  <td>Yes</td>
                  <td>
                    <Link className="btn btn-info btn-info-new btn-sm me-1">
                      <i className="ri-file-download-line" data-tooltip="Edit"></i>
                    </Link>
                    <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                      <i className="ri-delete-bin-6-line" data-tooltip="Delete"></i>
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>(2)</td>
                  <td>Human Connection to Patient Care Empathy</td>
                  <td className="p-1">
                    <img
                      className="w-[100px]"
                      src="/src/assets/images/agency7.png"
                    />
                  </td>
                  <td>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Tempore rerum voluptatum earum qui fuga cumque ipsa esse
                    dolores repellendus porro.
                  </td>
                  <td>4 Min</td>
                  <td>Yes</td>
                  <td>
                    <Link className="btn btn-info btn-info-new btn-sm me-1">
                      <i className="ri-file-download-line" data-tooltip="Edit"></i>
                    </Link>
                    <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                      <i className="ri-delete-bin-6-line" data-tooltip="Delete"></i>
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>(3)</td>
                  <td>Human Connection to Patient Care Empathy</td>
                  <td className="p-1">
                    <img
                      className="w-[100px]"
                      src="/src/assets/images/agency7.png"
                    />
                  </td>
                  <td>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Tempore rerum voluptatum earum qui fuga cumque ipsa esse
                    dolores repellendus porro.
                  </td>
                  <td>4 Min</td>
                  <td>Yes</td>
                  <td>
                    <Link className="btn btn-info btn-info-new btn-sm me-1">
                      <i className="ri-file-download-line" data-tooltip="Edit"></i>
                    </Link>
                    <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                      <i className="ri-delete-bin-6-line" data-tooltip="Delete"></i>
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>(4)</td>
                  <td>Human Connection to Patient Care Empathy</td>
                  <td className="p-1">
                    <img
                      className="w-[100px]"
                      src="/src/assets/images/agency7.png"
                    />
                  </td>
                  <td>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Tempore rerum voluptatum earum qui fuga cumque ipsa esse
                    dolores repellendus porro.
                  </td>
                  <td>4 Min</td>
                  <td>Yes</td>
                  <td>
                    <Link className="btn btn-info btn-info-new btn-sm me-1">
                      <i className="ri-file-download-line" data-tooltip="Edit"></i>
                    </Link>
                    <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                      <i className="ri-delete-bin-6-line" data-tooltip="Delete"></i>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
            <Pagination />
          </div>
          <div className="modal-footer bg-light py-2">
            <button
              type="button"
              className="btn btn-danger btn-danger-new btn-sm"
              data-bs-dismiss="modal"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModel;
