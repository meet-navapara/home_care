import React from "react";
import Loader from "../../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../../Utility/NoDataFound/NoDataFound";
import { Link } from "react-router-dom";
import { DateFromISOString } from "../../../../../Utility/DateTimeFromISOString/DateFromISOString";
import TotalCurrency from "../../../../../Utility/Currency/TotalCurrency";

// ReviewNotes:- P2 - Move Date format to config file
// ReviewNotes:- P2 - Move Currency & number format to utility file
// ReviewNotes:- P2 - Buttons should be move to common component

export default function Listing({ data, getData, loading }) {
  return (
    <tbody className={`relative ${loading["GetSMSAudit"] ? "h-[300px]" : ""}`}>
      {loading["GetSMSAudit"] ? (
        <Loader />
      ) : data?.data?.length > 0 ? (
        <>
          {data?.data?.map((item, id) => {
            return (
              <tr key={id}>
                <td>{item.OrganizationName}</td>
                <td>{item.Provider}</td>
                <td>{item.Module}</td>

                <td>{DateFromISOString(item.Date)}</td>
                <td>{item.smsCount}</td>
                <td>${Math.round(item.Cost * 10000) / 10000}</td>
                <td>
                  {" "}
                  <button
                    type="button"
                    className="btn btn-info btn-info-new  btn-sm "
                    data-bs-toggle="modal"
                    data-bs-target={`#view-sms-audit-modal`}
                    onClick={() => getData(item.Id)}
                    data-toggle="tooltip"
                    data-tooltip="View"
                  >
                    <Link to="">
                      <i className="ri-eye-line label-icon align-middle" />
                    </Link>
                  </button>
                </td>
              </tr>
            );
          })}
          <tr>
            <td className="border-none"></td>
            <td className="border-none"></td>
            <td className="border-none"></td>
            <td className="border-none"></td>
            <td className="border-none"></td>
            <td className=" font-semibold" colSpan={2}>
              Total:{" "}
              <span className="font-bold">
                <TotalCurrency currency={data?.totalCost?.toFixed(2)} />
              </span>
            </td>
          </tr>
        </>
      ) : (
        <NoDataFound colSpan={6} />
      )}
    </tbody>
  );
}
