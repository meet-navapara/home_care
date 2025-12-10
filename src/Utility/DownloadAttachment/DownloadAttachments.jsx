import { useDispatch } from "react-redux";
import { ViewTicketAttachments } from "../../Redux/Thunks/Admin/TicketingSystemThunks";

const useDownloadAttachment = () => {
  const dispatch = useDispatch();

  const handleDownload = async (url) => {
 
    try {


      if (!url) {
        console.error("Invalid attachment data");
        return;
      }

      const updateData = {
        Type: "tickets",
        ImageName: url,
      };
      await dispatch(ViewTicketAttachments(updateData))
        .unwrap()
        .then((res) => {
          console.log(res);
          window.open(res, "_blank");
        });
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return handleDownload;
};

export default useDownloadAttachment;
