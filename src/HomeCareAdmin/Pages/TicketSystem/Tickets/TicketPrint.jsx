import React from "react";


export default function TicketPrint({ id }) {
  return (
    <button
      type="button"
      onClick={async () => {
        window.open(`/ticket-pdf/${id}`, "_blank");
      }}
      className="btn !bg-[#557ff1] btn7 btn-sm "
     data-tooltip="Print"
    >
      <i className="ri-printer-line label-icon text-white align-middle" />
    </button>
  );
}
