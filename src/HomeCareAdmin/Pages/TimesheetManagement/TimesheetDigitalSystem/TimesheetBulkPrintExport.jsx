/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import html2pdf from "html2pdf.js";

import { BulkPDFHtmlContent } from "./BulkPDFHtmlContent";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const TimesheetBulkPrintExport = ({
  exportLoading,
  timesheetData,
  bulkExport,
  dataView,
  filters,
}) => {
  const [btnLoader, setBtnLoader] = useState(false);
  const generatePdf = async (action) => {
    if (!dataView?.data?.length) return;

    setBtnLoader(true);

    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = pdf.internal.pageSize.getWidth();

    const pageHeight = pdf.internal.pageSize.getHeight();

    for (let i = 0; i < dataView.data.length; i++) {
      const singleHtml = BulkPDFHtmlContent([dataView.data[i]]);

      const element = document.createElement("div");

      element.innerHTML = singleHtml;
      element.style.width = "210mm";
      element.style.background = "white";
      element.style.padding = "8mm";
      element.style.boxSizing = "border-box";
      element.style.position = "absolute";
      element.style.top = "0";
      element.style.left = "-9999px"; // screen ke bahar
      element.style.zIndex = "-1";

      document.body.appendChild(element);

      // Wait for images to fully load (signatures)
      await new Promise((resolve) => setTimeout(resolve, 400));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        scrollY: 0,
      });

      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      const contentWidth = (canvas.width * 25.4) / 96;
      const contentHeight = (canvas.height * 25.4) / 96;

      // Scale to fit inside A4
      const scale = Math.min(
        pageWidth / contentWidth,
        pageHeight / contentHeight
      );
      const renderWidth = contentWidth * scale;
      const renderHeight = contentHeight * scale;

      const x = (pageWidth - renderWidth) / 2;
      const y = 0;

      if (i > 0) pdf.addPage();

      pdf.addImage(
        imgData,
        "JPEG",
        x,
        y,
        renderWidth,
        renderHeight,
        "",
        "FAST"
      );

      document.body.removeChild(element);
    }

    setBtnLoader(false);

    if (action === "download") {
      pdf.save(
        `digital-bulk-timesheet-${moment().format("MM-DD-YYYY-HH-mm")}.pdf`
      );

      setBtnLoader(false);
    }
  };

  useEffect(() => {
    if (dataView?.data?.length > 0) {
      generatePdf("download");
    }
  }, [dataView]);

  return (
    <>
      <button
        type="button"
        className="btn-padding btn btn-sm btn-success btn-success-new"
        onClick={async () => {
          // setDownloadLoader(true);

          await bulkExport();
        }}
        disabled={exportLoading || btnLoader || !timesheetData?.total}
      >
        {exportLoading || btnLoader ? (
          <span
            className="spinner-border me-2 spinner-border-sm"
            role="status"
            aria-hidden="true"
          ></span>
        ) : (
          <i className="ri-download-fill align-middle me-2" />
        )}
        Bulk Print Export
      </button>
    </>
  );
};

export default TimesheetBulkPrintExport;
