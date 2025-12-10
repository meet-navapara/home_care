import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import html2pdf from "html2pdf.js";
import Loader from "../../../../Utility/Loader/Loader";
import { TicketsViewById } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { TicketHTMLContent } from "./TicketHTMLContent";

const TicketPDF = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { name } = useParams();

  let dataView = useSelector((state) => state?.ticketing?.selectedData?.data);
  const loading = useSelector(
    (state) => state?.ticketing?.loading?.TicketsViewById
  );
  const htmlContent = dataView && TicketHTMLContent(dataView);
  const [pdfData, setPdfData] = useState("");

  const viewTicketById = async (id) => {
    await dispatch(TicketsViewById(id))
      .unwrap()
      .catch((error) => {
        // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
        alert(`Error: ${error || "Something went wrong!"}`);
        window.close();
      });
  };

  useEffect(() => {
    if (name) {
      viewTicketById(name);
    }
  }, []);

  const generatePdf = (action) => {
    if (dataView && action) {
      const opt = {
        margin: 10,
        filename: "test.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };

      html2pdf()
        ?.set(opt)
        .from(htmlContent)
        .toPdf()
        .get("pdf")
        .then((pdf) => {
          if (action === "view") {
            const pdfDataUri = pdf.output("datauristring");
            setPdfData(pdfDataUri);
          }
        })
        .catch((error) => {
          console.error("PDF generation error:", error);
        });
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

export default TicketPDF;
