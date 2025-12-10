import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { DownloadImg } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useParams } from "react-router-dom";
import moment from "moment";

export default function ChatImgDownload() {
  const dispatch = useDispatch();
  const { orgId, msgId } = useParams();

  const handleDownload = async () => {
    try {
      const imageUrl = await dispatch(
        DownloadImg({ OrgId: orgId, messageKey: msgId })
      ).unwrap();

      if (!imageUrl) {
        console.error("No attachment URL found");
        return;
      }

      try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `attachment ${moment().format("MM-DD-YYYY-HH-mm")}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (blobErr) {
        console.warn("Fetch as blob failed, trying fallback download", blobErr);

        // fallback: direct download (browser may view image instead)
        const fallbackLink = document.createElement("a");
        fallbackLink.href = imageUrl;
        fallbackLink.download = fileName || "download.jpg";
        document.body.appendChild(fallbackLink);
        fallbackLink.click();
        document.body.removeChild(fallbackLink);
      }

      // Close tab after delay

      window.close();
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  useEffect(() => {
    handleDownload();
  }, []);

  return null; // No UI needed
}
