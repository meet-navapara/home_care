/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { PDFHtmlContent } from "./PDFHtmlContent";

const PrintPage = ({ id, data, timesheetDataView, dataView }) => {
  const logoImg = dataView?.OrgLogo;
  const cSignature = dataView?.visitData?.CaregiverSignatureBase64;
  const pSignature = dataView?.visitData?.PatientSignatureBase64;
  console.log("timesheetData?.visitData?.IsPushHHAFlag", dataView);
  const htmlContent =
    dataView && PDFHtmlContent(dataView, logoImg, cSignature, pSignature);

  const [download, setDownload] = useState("");
  const [downloadLoader, setDownloadLoader] = useState(false);


  //ReviewNotes:-P1- Invetstigate and merge this code with PDFViewer page
  const generatePdf = async (action) => {
    if (dataView && action === "download") {
      try {
        setDownloadLoader(true);
        console.log("timesheetData?.visitData?.IsPushHHAFlag", htmlContent);
        // Create a temporary container
        const wrapper = document.createElement("div");
        wrapper.innerHTML = htmlContent;
        wrapper.style.width = "210mm";
        wrapper.style.background = "white";
        wrapper.style.padding = "10px";
        wrapper.style.overflow = "hidden";
        wrapper.style.boxSizing = "border-box";

        document.body.appendChild(wrapper);

        // Capture canvas
        const canvas = await html2canvas(wrapper, {
          scale: 3,
          useCORS: true,
          logging: false,
          windowWidth: wrapper.scrollWidth,
        });

        const imgData = canvas.toDataURL("image/jpeg", 1.0);
        const pdf = new jsPDF("p", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        // Convert content size from px → mm
        const contentWidth = (canvas.width * 25.4) / 96;
        const contentHeight = (canvas.height * 25.4) / 96;

        // Calculate scale so content fits entirely within A4
        const scale = Math.min(
          pageWidth / contentWidth,
          pageHeight / contentHeight
        );

        const renderWidth = contentWidth * scale;
        const renderHeight = contentHeight * scale;

        // Center content
        const x = (pageWidth - renderWidth) / 2;
        const y = 0;

        // Force single page — everything scales down
        pdf.addImage(imgData, "JPEG", x, y, renderWidth, renderHeight);

        const fileName =
          (data?.PDFName || "Timesheet").replace(/\s+/g, "-") + ".pdf";
        pdf.save(fileName);

        document.body.removeChild(wrapper);
        setDownloadLoader(false);
        setDownload("");
      } catch (error) {
        console.error("PDF generation error:", error);
        setDownloadLoader(false);
        setDownload("");
      }
    }
  };

  useEffect(() => {
    if (download === "download") {
      generatePdf("download");
    }
  }, [dataView]);

  return (
    <>
      <button
        type="button"
        className="btn !bg-[#3ab0be] btn6 btn-sm me-1"
        data-tooltip="Download Timesheet"
        onClick={async () => {
          setDownload("download");
          await timesheetDataView(id, setDownloadLoader);
        }}
        disabled={downloadLoader}
      >
        {downloadLoader ? (
          <div
            className="spinner-border h-[15px] w-[15px] text-light"
            role="status"
          >
            <span className="sr-only">Loading...</span>
          </div>
        ) : (
          <i className="ri-download-fill label-icon text-white align-middle" />
        )}
      </button>

      <button
        type="button"
        onClick={() => {
          window.open(`/pdf/${id}`, "_blank");
        }}
        className="btn !bg-[#557ff1] btn7 btn-sm me-1"
        data-tooltip="Print Timesheet"
      >
        <i className="ri-printer-line label-icon text-white align-middle" />
      </button>
    </>
  );
};

export default PrintPage;
