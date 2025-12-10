import React from "react";

import { Link } from "react-router-dom";
import NoDataFound from "../../../../../Utility/NoDataFound/NoDataFound";

export default function PhoneCarrierList({
  PhoneCarrierData,
  getPhoneCarrierId,
  OpenModal,
}) {
  return (
    <>
      {PhoneCarrierData?.length > 0 ? (
        PhoneCarrierData?.map((item, i) => {
          return (
            <>
              <tr key={i}>
                <td className="p-2 text-end">{i + 1}</td>
                <td className="px-3 py-2">{item.CarrierName}</td>
                <td className="px-3 py-2">{item.EndpointUrl}</td>
                <td className="sm-btn action-buttons text-end pe-3">
                  <div className="inline-flex gap-1 justify-end">
                    <button
                      type="button"
                      className="btn btn-primary btn-primary-new  btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target={`#editPhoneCarrier`}
                      onClick={() => {
                        getPhoneCarrierId(item.Id);
                      }}
                    >
                      <Link to="#" data-tooltip="Edit">
                        <i className="ri-pencil-line label-icon align-middle"></i>
                      </Link>
                    </button>
                    <button
                      type="button"
                      className="btn btn-warning btn-warning -new  btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target={`#setPhoneCarrier`}
                      onClick={() => {
                        getPhoneCarrierId(item.Id);
                      }}
                    >
                      <Link to="#" data-tooltip="API Info">
                        <i className="ri-add-circle-line align-middle"></i>
                      </Link>
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-danger-new  btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target={`#deletePhoneCarrier`}
                      onClick={() => OpenModal(item.Id, item)}
                    >
                      <Link to="#" data-tooltip="Delete">
                        <i className="ri-delete-bin-fill label-icon align-middle"></i>
                      </Link>
                    </button>
                  </div>
                </td>
              </tr>
            </>
          );
        })
      ) : (
        <NoDataFound colSpan={6} />
      )}
    </>
  );
}
