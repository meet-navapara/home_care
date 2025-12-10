import React from "react";

import { Link, useNavigate } from "react-router-dom";
import NoDataFound from "../../../../../Utility/NoDataFound/NoDataFound";

export default function AgencyUserListing({
  AgencyUserData,
  OpenModal,
  CPOpenModal,
}) {
  const navigate = useNavigate();

  return (
    <>
      {AgencyUserData?.length > 0 ? (
        AgencyUserData?.map((item) => {
          return (
            <tr>
              <td className="text-start align-middle">{item.FirstName}</td>
              <td className="text-start align-middle">{item.LastName}</td>
              <td className="text-start align-middle">{item.Email}</td>
              <td className="text-start align-middle">
                {item.Status ? (
                  <span className="badge rounded-pill  bg-success">Active</span>
                ) : (
                  <span className="badge rounded-pill  bg-danger">
                    In-Active
                  </span>
                )}
              </td>
              <td className="sm-btn action-buttons text-end pe-3">
                <div className="flex gap-1 items-center justify-end">
                  <button
                    type="button"
                    className="btn btn-warning btn-warning-new  btn-sm"
                    data-tooltip="Edit"
                    onClick={() => {
                      location.pathname.split("/")[1] == "admin"
                        ? navigate(`/admin/user-maintenance/edit/${item.Id}`, {
                            state: {
                              previousPath:
                                location.pathname + location?.search || "",
                            },
                          })
                        : navigate(`/agency/edit-user/${item.Id}`, {
                            state: {
                              previousPath:
                                location.pathname + location?.search || "",
                            },
                          });
                    }}
                  >
                    <Link>
                      <i className="ri-pencil-line label-icon align-middle"></i>
                    </Link>
                  </button>
                  <button
                    type="button"
                    className="btn btn-info btn-info-new  btn-sm "
                     data-tooltip="Change Password"
                    data-bs-toggle="modal"
                    data-bs-target={`#sendmail${item.Id}`}
                    onClick={() => CPOpenModal(item.Id)}
                  >
                    <Link to="">
                      <i className="ri-lock-password-line label-icon align-middle"></i>
                    </Link>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new  btn-sm"
                    data-bs-toggle="modal"
                    data-bs-target={`#deleteAgencyUser${item.Id}`}
                    onClick={() => OpenModal(item.Id, item)}
                  >
                    <Link to="#" data-tooltip="Delete">
                      <i className="ri-delete-bin-fill label-icon align-middle"></i>
                    </Link>
                  </button>
                </div>
              </td>
            </tr>
          );
        })
      ) : (
        <NoDataFound colSpan={6} />
      )}
    </>
  );
}
