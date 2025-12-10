import React from "react";

import { Link, useNavigate } from "react-router-dom";

export default function AgencyListing({ agencyData, OpenModal, CPOpenModal }) {
  const navigate = useNavigate();

  return (
    <>
      {agencyData?.length > 0 ? (
        agencyData?.map((item, i) => {
          return (
            <tr key={i}>
              <td>{item.OrganizationName}</td>
              <td>{item.ContactName}</td>
              <td>{item.Email}</td>
              <td>{item.Phone}</td>
              <td className="sm-btn action-buttons text-end">
                <span className="flex gap-1 justify-end">
                  <button
                    type="button"
                    className="btn btn7 btn-sm"
                    data-tooltip="Manage Users"
                    data-toggle="tooltip"
                    data-placement="top"
                    onClick={() =>
                      navigate(`/agency/users/${item.Id}`, {
                        state: {
                          previousPath:
                            location.pathname + location?.search || "",
                        },
                      })
                    }
                  >
                    <Link>
                      <i className="ri-user-fill label-icon align-middle"></i>
                    </Link>
                  </button>
                  <button
                    type="button"
                    className="btn btn-warning btn-warning-new  btn-sm"
                    data-tooltip="Edit"
                    onClick={() =>
                      navigate(`/agency/edit/${item.Id}`, {
                        state: {
                          previousPath:
                            location.pathname + location?.search || "",
                        },
                      })
                    }
                  >
                    <i className="ri-pencil-line label-icon align-middle"></i>
                  </button>
                  <button
                    type="button"
                    className="btn btn-info btn-info-new  btn-sm "
                    data-bs-toggle="modal"
                    data-bs-target={`#sendmail-agency${item.UserId}`}
                    onClick={() => CPOpenModal(item.UserId)}
                  >
                    <Link data-tooltip="Change Password">
                      <i className="ri-lock-password-line label-icon align-middle"></i>
                    </Link>
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new  btn-sm"
                    data-bs-toggle="modal"
                    data-bs-target={`#deleteAgency${item.Id}`}
                    onClick={() => OpenModal(item.Id, item)}
                  >
                    <Link to="#" data-tooltip="Delete">
                      <i className="ri-delete-bin-fill label-icon align-middle"></i>
                    </Link>
                  </button>
                </span>
              </td>
            </tr>
          );
        })
      ) : (
        <>
          <tr className="">
            <td colSpan={5} className=" text-center border-0">
              No Data Found
            </td>
          </tr>
        </>
      )}
    </>
  );
}
