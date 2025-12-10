import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { TimeSheetMgmtDataView } from "../../../Redux/Thunks/Admin/TimesheetThunks";
import { useDispatch, useSelector } from "react-redux";
import { PDFHtmlContent } from "./PDFHtmlContent";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Loader from "../../../Utility/Loader/Loader";

const PDFViewer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const location = useLocation();
  const { name } = useParams();

  let dataView = useSelector((state) => state?.timesheet?.selectedData?.data);
  const loading = useSelector(
    (state) => state?.timesheet?.loading?.TimeSheetMgmtDataView
  );
  const logoImg = dataView?.OrgLogo;
  const cSignature = dataView?.visitData?.CaregiverSignatureBase64;

  const pSignature = dataView?.visitData?.PatientSignatureBase64;
  const htmlContent =
    dataView && PDFHtmlContent(dataView, logoImg, cSignature, pSignature);
  const [pdfData, setPdfData] = useState("");

  const timesheetDataView = (id) => {
    // API TimeSheetMgmtDataView
    dispatch(TimeSheetMgmtDataView({ id }))
      .unwrap()
      .catch((error) => {
        if (error == "Invalid or expired token") {
          navigate("/login", {
            state: { from: location }, // 👈 store where they came from
          });
          localStorage.removeItem("authToken");
        }
      });
  };

  useEffect(() => {
    if (name) {
      timesheetDataView(name);
    }
  }, []);

 const generatePdf = async (action) => {
  if (dataView && action) {
    const element = document.createElement("div");
    element.innerHTML = htmlContent;
    element.style.width = "210mm";
    element.style.background = "white";
    element.style.padding = "10px";
    element.style.margin = "0 auto";

    document.body.appendChild(element);

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      scrollY: 0,
      logging: false,
    });

    const imgData = canvas.toDataURL("image/jpeg", 1.0);
    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Convert canvas size from px to mm
    const contentWidth = (canvas.width * 25.4) / 96;
    const contentHeight = (canvas.height * 25.4) / 96;

    // Agar content height pageHeight se zyada hai to scale karke fit karo
    const scale = Math.min(
      pageWidth / contentWidth,
      pageHeight / contentHeight
    );

    const renderWidth = contentWidth * scale;
    const renderHeight = contentHeight * scale;

    const x = (pageWidth - renderWidth) / 2;
    const y = 0;

    pdf.addImage(imgData, "JPEG", x, y, renderWidth, renderHeight);

    if (action === "view") {
      const pdfBlob = pdf.output("bloburl");
      setPdfData(pdfBlob);
    } else if (action === "download") {
      pdf.save("Timesheet.pdf");
    }

    document.body.removeChild(element);
  }
};


  useEffect(() => {
    generatePdf("view");
  }, [dataView]);

  return (
    <div className="h-screen">
      {!loading && pdfData ? (
        <iframe
          title={state?.name || "PDF"}
          src={pdfData}
          width="100%"
          height="100%"
        />
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default PDFViewer;
